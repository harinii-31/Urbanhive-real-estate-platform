from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
from selenium.webdriver.common.keys import Keys
import time

# Initialize WebDriver
driver = webdriver.Chrome()
driver.get("http://localhost/Urbanhive/Login.html")  # Replace with the correct path
driver.maximize_window()

# Utility Functions
def fill_form(name, phone, email, role, password, confirm_password):
    driver.find_element(By.ID, "name").clear()
    driver.find_element(By.ID, "name").send_keys(name)

    driver.find_element(By.ID, "phone").clear()
    driver.find_element(By.ID, "phone").send_keys(phone)

    driver.find_element(By.ID, "email").clear()
    driver.find_element(By.ID, "email").send_keys(email)

    select_role = Select(driver.find_element(By.ID, "role"))
    if role:
        select_role.select_by_value(role)

    driver.find_element(By.ID, "password").clear()
    driver.find_element(By.ID, "password").send_keys(password)

    driver.find_element(By.ID, "confirmPassword").clear()
    driver.find_element(By.ID, "confirmPassword").send_keys(confirm_password)

    driver.find_element(By.XPATH, "//button[text()='Proceed to Register']").click()

# Test Scenarios
def test_valid_submission():
    fill_form("John Doe", "9876543210", "john@example.com", "customer", "abc12", "abc12")
    time.sleep(2)
    print("Valid submission test completed.")

def test_empty_fields():
    fill_form("", "", "", "", "", "")
    time.sleep(2)
    print("Empty fields test completed.")

def test_invalid_phone():
    fill_form("John Doe", "12345", "john@example.com", "agent", "abc12", "abc12")
    time.sleep(2)
    print("Invalid phone test completed.")

def test_invalid_email():
    fill_form("John Doe", "9876543210", "john@.com", "customer", "abc12", "abc12")
    time.sleep(2)
    print("Invalid email test completed.")

def test_password_mismatch():
    fill_form("John Doe", "9876543210", "john@example.com", "customer", "abc12", "abc34")
    time.sleep(2)
    print("Password mismatch test completed.")

def test_weak_password():
    fill_form("John Doe", "9876543210", "john@example.com", "customer", "abc", "abc")
    time.sleep(2)
    print("Weak password test completed.")

def test_role_not_selected():
    fill_form("John Doe", "9876543210", "john@example.com", "", "abc12", "abc12")
    time.sleep(2)
    print("Role not selected test completed.")

# Running Tests
test_valid_submission()
test_empty_fields()
test_invalid_phone()
test_invalid_email()
test_password_mismatch()
test_weak_password()
test_role_not_selected()

# Close the browser
driver.quit()