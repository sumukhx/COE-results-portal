import requests
import sys
from datetime import datetime
import json

class COEPortalAPITester:
    def __init__(self, base_url="https://coe-portal-1.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text}")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text
                })

            return success, response.json() if success and response.content else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )
        return success

    def test_invalid_login(self):
        """Test login with invalid credentials"""
        success, response = self.run_test(
            "Invalid Login",
            "POST",
            "auth/login",
            401,
            data={"student_id": "INVALID", "password": "INVALID"}
        )
        return success

    def test_valid_login(self):
        """Test login with valid credentials and get token"""
        success, response = self.run_test(
            "Valid Login",
            "POST",
            "auth/login",
            200,
            data={"student_id": "E23CSEU0240", "password": "BU@#0240"}
        )
        if success and 'token' in response:
            self.token = response['token']
            print(f"   Token obtained: {self.token[:20]}...")
            # Verify student data
            if response.get('student', {}).get('name') == 'SUMUKH CHHABRA':
                print("   ✅ Student data correct")
            else:
                print("   ❌ Student data incorrect")
            return True
        return False

    def test_verify_auth(self):
        """Test auth verification"""
        success, response = self.run_test(
            "Verify Auth",
            "GET",
            "auth/verify",
            200
        )
        return success

    def test_get_profile(self):
        """Test get profile endpoint"""
        success, response = self.run_test(
            "Get Profile",
            "GET",
            "auth/profile",
            200
        )
        if success:
            # Verify profile data
            expected_fields = ['student_id', 'name', 'program', 'academic_year', 'semester', 'profile_photo']
            for field in expected_fields:
                if field not in response:
                    print(f"   ❌ Missing field: {field}")
                    return False
            print("   ✅ All profile fields present")
        return success

    def test_semester5_result(self):
        """Test semester 5 result endpoint"""
        success, response = self.run_test(
            "Semester 5 Result",
            "GET",
            "result/sem5",
            200
        )
        if success:
            # Verify result structure
            required_fields = ['student', 'semester', 'courses', 'summary', 'pdf_url']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing field: {field}")
                    return False
            
            # Check courses count
            courses = response.get('courses', [])
            if len(courses) != 8:
                print(f"   ❌ Expected 8 courses, got {len(courses)}")
                return False
            
            # Check SGPA and CGPA
            summary = response.get('summary', {})
            if summary.get('sgpa') != 7.96:
                print(f"   ❌ Expected SGPA 7.96, got {summary.get('sgpa')}")
                return False
            if summary.get('cgpa') != 8.16:
                print(f"   ❌ Expected CGPA 8.16, got {summary.get('cgpa')}")
                return False
            
            print("   ✅ All result fields and values correct")
        return success

    def test_logout(self):
        """Test logout endpoint"""
        success, response = self.run_test(
            "Logout",
            "POST",
            "auth/logout",
            200
        )
        return success

    def test_unauthorized_access(self):
        """Test accessing protected endpoint without token"""
        # Temporarily remove token
        temp_token = self.token
        self.token = None
        
        success, response = self.run_test(
            "Unauthorized Access",
            "GET",
            "auth/profile",
            401
        )
        
        # Restore token
        self.token = temp_token
        return success

def main():
    print("🚀 Starting Bennett University COE Portal API Tests")
    print("=" * 60)
    
    tester = COEPortalAPITester()
    
    # Test sequence
    tests = [
        ("Root Endpoint", tester.test_root_endpoint),
        ("Invalid Login", tester.test_invalid_login),
        ("Valid Login", tester.test_valid_login),
        ("Verify Auth", tester.test_verify_auth),
        ("Get Profile", tester.test_get_profile),
        ("Semester 5 Result", tester.test_semester5_result),
        ("Logout", tester.test_logout),
        ("Unauthorized Access", tester.test_unauthorized_access),
    ]
    
    for test_name, test_func in tests:
        try:
            test_func()
        except Exception as e:
            print(f"❌ {test_name} failed with exception: {str(e)}")
            tester.failed_tests.append({
                "test": test_name,
                "error": str(e)
            })

    # Print results
    print("\n" + "=" * 60)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failure in tester.failed_tests:
            print(f"   - {failure.get('test', 'Unknown')}: {failure.get('error', failure.get('response', 'Unknown error'))}")
    
    success_rate = (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0
    print(f"📈 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())