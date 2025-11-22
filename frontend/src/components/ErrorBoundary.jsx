import React from 'react';
import { Button, Result } from 'antd';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Result
                    status="500"
                    title="Something went wrong"
                    subTitle={this.state.error?.toString() || "Sorry, something went wrong."}
                    extra={<Button type="primary" onClick={() => window.location.reload()}>Reload Page</Button>}
                />
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
