const End_to_EndShopping_objects = {

checkout_checkbox :  'input[id="termsofservice"]',
checkout_button :    'button[id="checkout"]',
billing_address : 'select[id="billing-address-select"]',
existing_billing_address: '5221667',
billing_continue_btn: 'input[onclick="Billing.save()"]',
country :   'select[id="BillingNewAddress_CountryId"]',
country_option_france : 'option[value="33"]',
city: 'input[id="BillingNewAddress_City"]',
address1: 'input[id="BillingNewAddress_Address1"]',
postal_code:       'input[id="BillingNewAddress_ZipPostalCode"]',
 phone_number:  'input[id="BillingNewAddress_PhoneNumber"]',
shopping_cart_btn: 'a[href="/cart"]',
shipping_address_continue_btn: 'input[onclick="Shipping.save()"]',
shipping_method : 'input[id="shippingoption_0"]',
shipping_method_continue_btn:   'input[class="button-1 shipping-method-next-step-button"]',
payment_method: 'input[id="paymentmethod_2"]',
payment_method_continue_btn:       'input[class="button-1 payment-method-next-step-button"]',
card_type: 'select[id="CreditCardType"]',

cardholder_name: 'input[id="CardholderName"]',
card_number: 'input[id="CardNumber"]',
expiration_date_month_list:   'select[id="ExpireMonth"]',
expiration_date_year_list: 'select[id="ExpireYear"]',
card_code: 'input[id="CardCode"]',
payment_information_continue_btn: 'input[class="button-1 payment-info-next-step-button"]',
confirm_btn: 'input[class="button-1 confirm-order-next-step-button"]',
order_number: 'a[href*="/orderdetails/"]',
}

export default End_to_EndShopping_objects;