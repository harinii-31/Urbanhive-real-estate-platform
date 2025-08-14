from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
import time

# Set up the WebDriver (change path if needed)
driver = webdriver.Chrome()  # Use webdriver.Firefox() for Firefox

# Open the real estate homepage
driver.get("http://localhost/Urbanhive/homepage.html")  # Adjust path if hosted elsewhere
driver.maximize_window()

# Test 1: Verify Page Title
assert "Real Estate Page" in driver.title
print("Page title verified.")

# Test 2: Check navigation links are working
nav_links = ["buy.html", "rent.html", "auctions.html", "agents.html", "emi_cal.html"]
for link in nav_links:
    element = driver.find_element(By.XPATH, f"//a[@href='{link}']")
    assert element.is_displayed() and element.is_enabled()
    print(f"Navigation link {link} is working.")

# Test 3: Test Search Bar (Input Fields & Button)
budget_input = driver.find_element(By.XPATH, "//input[@placeholder='Budget']")
property_type_input = driver.find_element(By.XPATH, "//input[@placeholder='Property Type']")
search_button = driver.find_element(By.CLASS_NAME, "search-button")

budget_input.send_keys("50 Lakh")
property_type_input.send_keys("3 BHK")
search_button.click()
print("Search functionality tested.")



# Test 5: Verify 'Login' button
login_button = driver.find_element(By.XPATH, "//a[@href='http://localhost/Urbanhive/Login.html']")
assert login_button.is_displayed() and login_button.is_enabled()
login_button.click()
print("Login button is working.")

time.sleep(3)  # Wait for interactions
driver.quit()
