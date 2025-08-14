from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException, NoSuchElementException
import time

# Initialize WebDriver
driver = webdriver.Chrome()

# Define URL
driver.get("http://localhost/Urbanhive/register.html")  # Replace with the correct path
driver.maximize_window()

# Wait setup
wait = WebDriverWait(driver, 10)

def test_login(name, role, password):
    try:
        # Wait for the form to load
        wait.until(EC.presence_of_element_located((By.NAME, "name")))

        # Locate elements
        name_field = driver.find_element(By.NAME, "name")
        role_dropdown = Select(driver.find_element(By.NAME, "role"))
        password_field = driver.find_element(By.NAME, "password")
        login_button = driver.find_element(By.XPATH, "//button[@type='submit']")

        # Clear fields
        name_field.clear()
        password_field.clear()

        # Fill the form
        name_field.send_keys(name)
        role_dropdown.select_by_visible_text(role)
        password_field.send_keys(password)

        # Submit the form
        login_button.click()

        # Example delay for result (replace with actual validation logic if needed)
        time.sleep(2)

        # For testing: Print success message
        print(f"Tested with -> Name: '{name}', Role: '{role}', Password: '{password}'")

    except TimeoutException:
        print("Form elements did not load in time.")
    except NoSuchElementException as e:
        print(f"Element not found: {e}")
    except Exception as e:
        print(f"An error occurred: {e}")

# -------------- Test Scenarios --------------

# 1. Valid Login Test with correct credentials
test_login("John Doe", "Customer", "abc12")

# 2. Missing Name Field
test_login("", "Agent", "password123")

# 3. Missing Role
test_login("Alice", "", "password123")

# 4. Missing Password
test_login("Bob", "Customer", "")

# 5. Invalid Credentials
test_login("FakeUser", "Customer", "wrongpass")

# -------------------------------------------

# Close browser after tests
time.sleep(3)
driver.quit()
