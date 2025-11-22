import requests
import time

BASE_URL = "http://localhost:8000"

def test_flow():
    # Register
    email = f"test_{int(time.time())}@example.com"
    password = "password123"
    print(f"Registering {email}...")
    res = requests.post(f"{BASE_URL}/users/", json={"email": email, "password": password})
    if res.status_code != 200:
        print(f"Registration failed: {res.text}")
        return
    print("Registration success")

    # Login
    print("Logging in...")
    res = requests.post(f"{BASE_URL}/token", data={"username": email, "password": password})
    if res.status_code != 200:
        print(f"Login failed: {res.text}")
        return
    token = res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    print("Login success")

    # Create Sheet
    print("Creating sheet...")
    sheet_data = {"name": "Test Sheet", "description": "A test sheet"}
    res = requests.post(f"{BASE_URL}/sheets/", json=sheet_data, headers=headers)
    if res.status_code != 200:
        print(f"Create sheet failed: {res.text}")
        return
    sheet_id = res.json()["id"]
    print(f"Sheet created with ID {sheet_id}")

    # Get Sheets
    print("Listing sheets...")
    res = requests.get(f"{BASE_URL}/sheets/", headers=headers)
    if res.status_code != 200:
        print(f"List sheets failed: {res.text}")
        return
    sheets = res.json()
    print(f"Found {len(sheets)} sheets")

    # Update Sheet
    print("Updating sheet...")
    res = requests.put(f"{BASE_URL}/sheets/{sheet_id}", json={"name": "Updated Sheet", "description": "Updated"}, headers=headers)
    if res.status_code != 200:
        print(f"Update sheet failed: {res.text}")
        return
    print("Sheet updated")

    # Delete Sheet
    print("Deleting sheet...")
    res = requests.delete(f"{BASE_URL}/sheets/{sheet_id}", headers=headers)
    if res.status_code != 200:
        print(f"Delete sheet failed: {res.text}")
        return
    print("Sheet deleted")

if __name__ == "__main__":
    try:
        test_flow()
    except Exception as e:
        print(f"Test failed with exception: {e}")
