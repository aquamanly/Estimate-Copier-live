console.log("starting up!!");

function getPhoneNumber() {
  // Select the anchor tag that contains the phone number
  var phoneNumberElement = document.querySelector('.custAddress a[href^="tel:"]');
  
  // Check if the element exists
  if (phoneNumberElement) {
      // Get the phone number text content
      var phoneNumber = phoneNumberElement.textContent.trim();
      return phoneNumber;
  } else {
      return null;
  }
}


function getFormValues() {
  // Select the main container element
  // Extract the innerText from the DOM element
  //const rawText = document.querySelector("#headerRow > div.col-xs-7.col-md-8 > div > div.col-xs-3.col-sm-4 > div").innerText;
  const rawText = document.querySelector("#DetailsInfoCard > section > div.read-only > div > div.col-md-7 > div > div").innerText;
  console.log(rawText)
  // Split the text into individual lines
  const lines = rawText.split('\n').map(line => line.trim());

  // Regex to match the city, state, and zip code part
  const addressRegex = /(.+),\s+(\w{2})\s+(\d{5})$/;
  console.log(addressRegex)
  // Extract the name and the address components
  const name = lines[0];
  console.log(name)
  const address = lines[1];
  console.log(address)
  const match = lines[2].match(addressRegex);
  console.log(match)
  const email = document.querySelector("#DetailsInfoCard > section > div.read-only > div > div.col-md-7 > div > a").innerHTML;
  console.log(email)
  // Example usage
  const phone = getPhoneNumber();
  console.log(phone)
  if (phone) {
    //alert('Phone Number:', phone);
  } else {
  //alert('Phone number not found.');
}
if (!match) {
  console.error('Address format is incorrect:', lines[2]);
  // Handle the error, e.g., provide default values or display a message
  city = 'Unknown';
  state = 'Unknown';
  zip = 'Unknown';
} 

  const [, city, state, zip] = match;

  // Create the resulting JSON object
  const result = {
    name,
    email,
    address,
    city,
    state,
    zip,
    phone
  };

console.log(result)
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
  
}

getFormValues();