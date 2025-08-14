from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

# Initialize the WebDriver (e.g., Chrome)
driver = webdriver.Chrome()

# Open the webpage
driver.get("http://localhost/Urbanhive/buy.html")  # Replace with the actual path to your HTML file

# Maximize the window
driver.maximize_window()

# Function to print test case status
def print_test_case_status(test_case_name, status):
    if status:
        print(f"{test_case_name}: Tested Successfully ✅")
    else:
        print(f"{test_case_name}: Test Failed ❌")

# Test Case 1: Search by location (Bandra)
def test_search_by_location():
    try:
        search_input = driver.find_element(By.ID, "locationFilter")
        search_input.send_keys("Bandra")
        search_input.send_keys(Keys.RETURN)
        time.sleep(2)  # Wait for results to load

        # Verify if the results contain "Bandra"
        results = driver.find_elements(By.CLASS_NAME, "property-listing")
        for result in results:
            if "Bandra" not in result.text:
                print_test_case_status("Test Case 1: Search by Location", False)
                return
        print_test_case_status("Test Case 1: Search by Location", True)
    except Exception as e:
        print_test_case_status("Test Case 1: Search by Location", False)
        print(f"Error: {e}")

# Test Case 2: Filter by Property Type
def test_filter_by_property_type():
    try:
        # Wait for the dropdown button to be clickable
        property_type_dropdown = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Property Type')]"))
        )
        property_type_dropdown.click()

        # Wait for the checkbox to be clickable
        apartment_checkbox = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//label[contains(text(), 'Apartment')]/input"))
        )
        apartment_checkbox.click()
        time.sleep(2)  # Wait for results to load

        # Verify if all results are of type "Apartment"
        results = driver.find_elements(By.CLASS_NAME, "property-listing")
        for result in results:
            if "Apartment" not in result.text:
                print_test_case_status("Test Case 2: Filter by Property Type", False)
                return
        print_test_case_status("Test Case 2: Filter by Property Type", True)
    except Exception as e:
        print_test_case_status("Test Case 2: Filter by Property Type", False)
        print(f"Error: {e}")

# Test Case 3: Filter by BHK
def test_filter_by_bhk():
    try:
        # Wait for the dropdown button to be clickable
        bhk_dropdown = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'BHK')]"))
        )
        bhk_dropdown.click()

        # Wait for the checkbox to be clickable
        two_bhk_checkbox = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//label[contains(text(), '2 BHK')]/input"))
        )
        two_bhk_checkbox.click()
        time.sleep(2)  # Wait for results to load

        # Verify if all results are "2 BHK"
        results = driver.find_elements(By.CLASS_NAME, "property-listing")
        for result in results:
            if "2 BHK" not in result.text:
                print_test_case_status("Test Case 3: Filter by BHK", False)
                return
        print_test_case_status("Test Case 3: Filter by BHK", True)
    except Exception as e:
        print_test_case_status("Test Case 3: Filter by BHK", False)
        print(f"Error: {e}")

# Test Case 4: Filter by Budget
def test_filter_by_budget():
    try:
        # Wait for the dropdown button to be clickable
        budget_dropdown = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Budget')]"))
        )
        budget_dropdown.click()

        # Wait for the checkbox to be clickable
        budget_range_checkbox = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//label[contains(text(), '₹50 L - ₹1 Cr')]/input"))
        )
        budget_range_checkbox.click()
        time.sleep(2)  # Wait for results to load

        # Verify if all results fall within the budget range
        results = driver.find_elements(By.CLASS_NAME, "property-listing")
        for result in results:
            price = result.find_element(By.CLASS_NAME, "price").text
            if not ("₹50 L" <= price <= "₹1 Cr"):
                print_test_case_status("Test Case 4: Filter by Budget", False)
                return
        print_test_case_status("Test Case 4: Filter by Budget", True)
    except Exception as e:
        print_test_case_status("Test Case 4: Filter by Budget", False)
        print(f"Error: {e}")

# Test Case 5: Filter by Possession Status
def test_filter_by_possession_status():
    try:
        # Wait for the dropdown button to be clickable
        possession_dropdown = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Possession Status')]"))
        )
        possession_dropdown.click()

        # Wait for the checkbox to be clickable
        ready_to_move_checkbox = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//label[contains(text(), 'Ready to Move')]/input"))
        )
        ready_to_move_checkbox.click()
        time.sleep(2)  # Wait for results to load

        # Verify if all results are "Ready to Move"
        results = driver.find_elements(By.CLASS_NAME, "property-listing")
        for result in results:
            if "Ready to Move" not in result.text:
                print_test_case_status("Test Case 5: Filter by Possession Status", False)
                return
        print_test_case_status("Test Case 5: Filter by Possession Status", True)
    except Exception as e:
        print_test_case_status("Test Case 5: Filter by Possession Status", False)
        print(f"Error: {e}")

# Test Case 6: Reset Filters
def test_reset_filters():
    try:
        reset_button = driver.find_element(By.ID, "resetFilters")
        reset_button.click()
        time.sleep(2)  # Wait for filters to reset

        # Verify if all checkboxes are unchecked
        checkboxes = driver.find_elements(By.XPATH, "//input[@type='checkbox']")
        for checkbox in checkboxes:
            if checkbox.is_selected():
                print_test_case_status("Test Case 6: Reset Filters", False)
                return
        print_test_case_status("Test Case 6: Reset Filters", True)
    except Exception as e:
        print_test_case_status("Test Case 6: Reset Filters", False)
        print(f"Error: {e}")

# Test Case 7: Add Property in Bandra
def test_add_property():
    try:
        # Click "Add Property" button
        add_property_button = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.ID, "showFormButton"))
        )
        add_property_button.click()
        time.sleep(1)

        # Fill out property details
        title_input = WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.ID, "title")))
        title_input.send_keys("Luxury Apartment in Bandra")

        location_input = driver.find_element(By.ID, "location")
        location_input.send_keys("Bandra")

        property_type_select = Select(driver.find_element(By.ID, "propertyType"))
        property_type_select.select_by_visible_text("Apartment")

        bhk_select = Select(driver.find_element(By.ID, "bhk"))
        bhk_select.select_by_visible_text("3 BHK")

        price_input = driver.find_element(By.ID, "price")
        price_input.send_keys("25000000")  # Ensure no currency symbol

        size_input = driver.find_element(By.ID, "size")
        size_input.send_keys("1800")

        possession_select = Select(driver.find_element(By.ID, "possession"))
        possession_select.select_by_visible_text("Ready to Move")

        # Upload image
        image_input = driver.find_element(By.ID, "images")
        image_input.send_keys(r"C:\xampp\htdocs\Urbanhive\apt4.jpg")

        description_input = driver.find_element(By.ID, "description")
        description_input.send_keys("Luxurious 3 BHK apartment with premium amenities.")

        # Click submit button
        submit_button = driver.find_element(By.XPATH, "//button[@type='submit']")
        driver.execute_script("arguments[0].click();", submit_button)

        time.sleep(5)  # Wait for form to process

        # Refresh the page to check if the property is added
        driver.refresh()
        time.sleep(5)  # Give more time for data to load

        # Wait for property listing to appear
        property_listings = WebDriverWait(driver, 20).until(
            EC.presence_of_all_elements_located((By.CLASS_NAME, "property-listing"))
        )

        # Check if the property is present in listings
        property_added = False
        for listing in property_listings:
            if "Luxury Apartment in Bandra" in listing.text:
                property_added = True
                break

        if property_added:
            print_test_case_status("Test Case 7: Add Property", True)
        else:
            print_test_case_status("Test Case 7: Add Property", False)
            print("Property not found in listings after addition.")

    except Exception as e:
        print_test_case_status("Test Case 7: Add Property", False)
        print(f"Error: {e}")

        
# Run the test cases
test_search_by_location()
test_filter_by_property_type()
test_filter_by_bhk()
test_filter_by_budget()
test_filter_by_possession_status()
test_reset_filters()
test_add_property()


# Close the browser
driver.quit()