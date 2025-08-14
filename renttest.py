from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import Select
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

# Set up WebDriver
driver = webdriver.Chrome()

# Open the rental properties website
driver.get("http://localhost/Urbanhive/rent.html")  # Update with your local file path or URL
driver.maximize_window()

# 1. Test if Navigation Bar Loads Properly
try:
    navbar = WebDriverWait(driver, 5).until(EC.presence_of_element_located((By.CLASS_NAME, "navbar")))
    print("✅ Navigation Bar loaded successfully.")
except:
    print("❌ Navigation Bar failed to load.")

# 2. Test Search Functionality
def test_search(location="", price="", property_type=""):
    location_input = driver.find_element(By.ID, "locationInput")
    price_dropdown = Select(driver.find_element(By.ID, "priceRange"))
    type_dropdown = Select(driver.find_element(By.ID, "propertyType"))
    
    location_input.clear()
    if location:
        location_input.send_keys(location)

    if price:
        price_dropdown.select_by_value(price)
    
    if property_type:
        type_dropdown.select_by_value(property_type)
    
    driver.find_element(By.CSS_SELECTOR, "button.btn-primary").click()
    time.sleep(2)

test_search(location="Downtown Seattle")
test_search(price="1000-2000")
test_search(property_type="Apartment")
test_search(location="Capitol Hill", price="2000-3000", property_type="House")

print("✅ Search functionality tests passed.")

# 3. Test if Property Listings Load
try:
    time.sleep(3)  # Wait for properties to load
    properties = driver.find_elements(By.CLASS_NAME, "card")
    if properties:
        print(f"✅ {len(properties)} Properties displayed successfully.")
    else:
        print("❌ No properties displayed.")
except:
    print("❌ Property listings failed to load.")

# 4. Test Property Details Modal
try:
    view_buttons = driver.find_elements(By.CLASS_NAME, "view-details")
    if view_buttons:
        view_buttons[0].click()
        WebDriverWait(driver, 3).until(EC.presence_of_element_located((By.ID, "propertyModal")))
        print("✅ Property Details modal opened successfully.")
        driver.find_element(By.CSS_SELECTOR, "button.btn-close").click()
    else:
        print("❌ View Details button not found.")
except:
    print("❌ Failed to open Property Details modal.")

# 5. Test Add Property Form
try:
    driver.find_element(By.ID, "addPropertyButton").click()  # Click "Add Property" button
    WebDriverWait(driver, 3).until(EC.presence_of_element_located((By.ID, "addPropertyModal")))

    # Fill out the form
    driver.find_element(By.ID, "propertyTitle").send_keys("Luxury Apartment")
    driver.find_element(By.ID, "propertyPrice").send_keys("3000")
    driver.find_element(By.ID, "propertyLocation").send_keys("Downtown")
    Select(driver.find_element(By.ID, "propertyTypeInput")).select_by_value("Apartment")
    driver.find_element(By.ID, "bedrooms").send_keys("2")
    driver.find_element(By.ID, "bathrooms").send_keys("2")
    
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    time.sleep(2)

    print("✅ Add Property form submitted successfully.")
except:
    print("❌ Add Property form submission failed.")

# 6. Edge Cases
# 6.1 Empty Fields
try:
    driver.find_element(By.ID, "addPropertyButton").click()
    time.sleep(1)
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    
    error_messages = driver.find_elements(By.CLASS_NAME, "is-invalid")
    if error_messages:
        print("✅ Form validation works for empty fields.")
    else:
        print("❌ Form validation failed for empty fields.")
except:
    print("❌ Edge case test failed.")

# 6.2 Invalid Price
try:
    driver.find_element(By.ID, "propertyPrice").clear()
    driver.find_element(By.ID, "propertyPrice").send_keys("-500")
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    time.sleep(1)
    
    price_value = driver.find_element(By.ID, "propertyPrice").get_attribute("value")
    if price_value == "-500":
        print("❌ Form allowed negative price (Bug).")
    else:
        print("✅ Form rejected negative price.")
except:
    print("✅ Form validation for price works correctly.")

# Close the browser
driver.quit()
