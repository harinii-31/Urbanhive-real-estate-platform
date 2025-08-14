from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
import time

# Initialize WebDriver
driver = webdriver.Chrome()  # Ensure ChromeDriver is installed

# Open the Home Loan EMI Calculator Page
driver.get("http://localhost/Urbanhive/emi_cal.html")  # Change to your actual file path

# Maximize the browser window
driver.maximize_window()

def test_calculator(loan_amount, loan_tenure, interest_rate):
    """
    Function to test EMI calculation with various inputs.
    """
    print(f"Testing with Loan Amount: {loan_amount}, Loan Tenure: {loan_tenure}, Interest Rate: {interest_rate}")
    
    # Locate and clear input fields
    loan_amount_field = driver.find_element(By.ID, "loanAmount")
    loan_amount_field.clear()
    loan_amount_field.send_keys(str(loan_amount))

    interest_rate_field = driver.find_element(By.ID, "interestRate")
    interest_rate_field.clear()
    interest_rate_field.send_keys(str(interest_rate))

    # Select loan tenure
    tenure_dropdown = driver.find_element(By.ID, "loanTenure")
    tenure_dropdown.send_keys(str(loan_tenure) + " yrs")

    # Click the calculate button
    calculate_button = driver.find_element(By.CLASS_NAME, "calculate-btn")
    calculate_button.click()

    time.sleep(3)  # Wait for calculations (increased time)

    # Check for EMI result or error message
    try:
        emi_result = driver.find_element(By.ID, "emiResult").text
        if loan_amount <= 0 or interest_rate < 0:
            print("Error: EMI should not be calculated for negative/zero values!")
        else:
            print(f"Calculated EMI: ₹{emi_result}\n")
    except:
        error_message = driver.find_element(By.CLASS_NAME, "error-msg").text  # Ensure your page has a class for error messages
        print(f"Error Displayed: {error_message}\n")
    
    time.sleep(2)  # Pause to observe results before next test

# ** Test Cases **

# ✅ Valid Test Cases
test_calculator(5000000, 30, 7.5)  # High loan, long tenure
test_calculator(2000000, 20, 8.0)  # Medium loan, medium tenure
test_calculator(1000000, 15, 6.5)  # Small loan, short tenure

# ❌ Invalid Test Cases
test_calculator(-5000000, 30, 7.5)  # Negative loan amount
test_calculator(0, 30, 7.5)         # Zero loan amount
test_calculator(5000000, 0, 7.5)    # Zero tenure
test_calculator(5000000, 30, -2.5)  # Negative interest rate
test_calculator("", 30, 7.5)        # Empty loan amount
test_calculator(5000000, "", 7.5)   # Empty tenure
test_calculator(5000000, 30, "")    # Empty interest rate

# ** Repayment Details Test **
def test_repayment_schedule():
    """
    Function to test repayment schedule display.
    """
    year_buttons = driver.find_elements(By.CLASS_NAME, "year-btn")
    if not year_buttons:
        print("Repayment schedule year buttons are missing!")
        return
    
    for year_btn in year_buttons[:5]:  # Checking first 5 years
        year_btn.click()
        time.sleep(2)  # Increased delay
        print(f"Checked repayment schedule for: {year_btn.text}")

test_repayment_schedule()

# Close the browser
driver.quit()
