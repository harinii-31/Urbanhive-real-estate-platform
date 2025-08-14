from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

# Initialize WebDriver
options = webdriver.ChromeOptions()
options.add_argument("--disable-web-security")
driver = webdriver.Chrome(options=options)

# Test Case 1: Page Loading
def test_page_loading():
    try:
        driver.get("http://localhost/Urbanhive/auctions.html")  # Replace with your correct URL
        WebDriverWait(driver, 20).until(EC.presence_of_element_located((By.TAG_NAME, "body")))
        assert "Property Auctions" in driver.title, "Page title does not match."
        print("Test Case 1: Page loaded successfully.")
    except Exception as e:
        print("Error in Test Case 1:", str(e))

# Test Case 2: Property List Rendering
def test_property_list_rendering():
    try:
        WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.CLASS_NAME, "property-card")))
        property_cards = driver.find_elements(By.CLASS_NAME, "property-card")
        assert len(property_cards) > 0, "No property cards found."
        print("Test Case 2: Property list rendered successfully.")
    except Exception as e:
        print("Error in Test Case 2:", str(e))

# Test Case 3: Property Details Modal
def test_property_details_modal():
    try:
        property_cards = driver.find_elements(By.CLASS_NAME, "property-card")
        assert len(property_cards) > 0, "No property cards found."
        property_cards[0].click()  # Click on the first property card
        WebDriverWait(driver, 10).until(EC.visibility_of_element_located((By.ID, "propertyModal")))
        modal = driver.find_element(By.ID, "propertyModal")
        assert modal.is_displayed(), "Modal not displayed."
        print("Test Case 3: Property details modal opened successfully.")
    except Exception as e:
        print("Error in Test Case 3:", str(e))

# Test Case 4: Bidding Functionality
def test_bidding_functionality():
    try:
        bid_buttons = driver.find_elements(By.CLASS_NAME, "bid-button")
        assert len(bid_buttons) > 0, "No bid buttons found."

        # Click the first available bid button
        bid_buttons[0].click()

        # Wait for the bid history to update
        WebDriverWait(driver, 10).until(
            EC.text_to_be_present_in_element((By.CLASS_NAME, "bid-history"), "YourBid")
        )

        bid_history = driver.find_element(By.CLASS_NAME, "bid-history")
        assert "YourBid" in bid_history.text, "Bid not recorded correctly."
        print("Test Case 4: Bidding functionality tested successfully.")

    except Exception as e:
        print("Error in Test Case 4:", str(e))



# Test Case 5: System Bidding
def test_system_bidding():
    try:
        print("Waiting for system bid to appear...")
        
        # Use WebDriverWait instead of sleep
        WebDriverWait(driver, 15).until(
            EC.text_to_be_present_in_element((By.CLASS_NAME, "bid-history"), "System Bid")
        )
        
        bid_history = driver.find_element(By.CLASS_NAME, "bid-history")
        print("Bid history text:", bid_history.text)  # Debugging step
        
        assert "System Bid" in bid_history.text, "System bid not recorded."
        print("Test Case 5: System bidding tested successfully.")
    
    except Exception as e:
        print("Error in Test Case 5:", str(e))

# Test Case 6: Timer and Auction End
def test_timer_and_auction_end():
    try:
        timer = driver.find_element(By.CLASS_NAME, "timer")
        initial_time = timer.text
        time.sleep(180)  # Wait 3 minutes for auction to end
        updated_timer = driver.find_element(By.CLASS_NAME, "timer")
        assert updated_timer.text.strip().lower() == "auction ended", "Auction did not end correctly."
        print("Test Case 6: Timer and auction end tested successfully.")
    except Exception as e:
        print("Error in Test Case 6:", str(e))

# Test Case 7: Winner Declaration
def test_winner_declaration():
    try:
        winner_message = driver.find_element(By.CLASS_NAME, "winner-message")
        assert winner_message.is_displayed(), "Winner message not displayed."
        print("Test Case 7: Winner declaration tested successfully.")
    except Exception as e:
        print("Error in Test Case 7:", str(e))

# Run all test cases
try:
    test_page_loading()
    test_property_list_rendering()
    test_property_details_modal()
    test_bidding_functionality()
    test_system_bidding()
    test_timer_and_auction_end()
    test_winner_declaration()

finally:
    driver.quit()
