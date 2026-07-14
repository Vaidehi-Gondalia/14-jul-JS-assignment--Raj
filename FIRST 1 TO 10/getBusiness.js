//Write a function named getBusinessAddress that receives an Object representing a business as a parameter, and returns a string representation of the it's address.

function getBusinessAddress(business) {
  let temp = business.address;

  return `${temp.street}, number ${temp.number}, ${temp.zipCode}`;
}

console.log(
  getBusinessAddress({
    address: { number: 3, zipCode: 123500, street: "Avenuepark" },
    name: "100 Functions ltd.",
  }),
);
