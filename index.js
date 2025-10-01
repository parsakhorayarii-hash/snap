/*......|| variables in card 1 ||......*/
let head = document.getElementById("head1");
let body = document.getElementById("body1");
let footer = document.getElementById("footer1");
/*......|| fetches in card 1 ||......*/
fetch("bas.json") //fetching from our jdon file
  .then((response) => response.json()) //response from the server comes with pultiple parts such as heads, status, body etc. but we only want the body, body comes as a stream of data, unusable so we use response.json to cenvert the body to a usable js object named data
  .then((data) => {
    head.textContent = data[0].name;
    body.textContent = data[0].ingredients;
    footer.textContent = data[0].price;
  });
//now that body is js object named data, we use it to indicate our variables straight from the json file
/*......|| variables in card 2 ||......*/
let head2 = document.getElementById("head2");
let body2 = document.getElementById("body2");
let footer2 = document.getElementById("footer2");
/*......|| fetches in card 2 ||......*/
fetch("bas.json")
  .then((response) => response.json())
  .then((data) => {
    head2.textContent = data[1].name;
    body2.textContent = data[1].ingredients;
    footer2.textContent = data[1].price;
  });
/*......|| variables in card 3 ||......*/
let head3 = document.getElementById("head3");
let body3 = document.getElementById("body3");
let footer3 = document.getElementById("footer3");
/*......|| fetches in card 3 ||......*/
fetch("bas.json")
  .then((response) => response.json())
  .then((data) => {
    head3.textContent = data[2].name;
    body3.textContent = data[2].ingredients;
    footer3.textContent = data[2].price;
  });
/*......|| variables in card 4 ||......*/
let head4 = document.getElementById("head4");
let body4 = document.getElementById("body4");
let footer4 = document.getElementById("footer4");
/*......|| fetches in card 4  ||......*/
fetch("bas.json")
  .then((response) => response.json())
  .then((data) => {
    head4.textContent = data[3].name;
    body4.textContent = data[3].ingredients;
    footer4.textContent = data[3].price;
  });
/*......|| variables in cart ||......*/
let table = document.querySelector(".table");
let cart = []; //empty array that stores the products that the clinet chooses
/*......|| fetching and using foreach to connect each button with its product ||......*/
fetch("bas.json")
  .then((response) => response.json())
  .then((data) => {
    data.forEach((item, index) => {
      document.getElementById("head" + (index + 1)).textContent = item.name; //head1 , head2 , head3 and head4 idies will have their own products name
      document.getElementById("body" + (index + 1)).textContent =
        item.ingredients; //same goes with body idies for 1 to 4, geting their uniqe ingredients (which i didnt use here)
      document.getElementById("footer" + (index + 1)).textContent = item.price; // footers 1 to 4 get their own prices
      /*......|| adding an event to each button ||......*/
      let button = document.querySelectorAll(".button")[index]; // a variable for each button with the index passed as the parameter
      button.addEventListener("click", () => {
        addToCart(item); //if a button is clicked addtocart function with the item parameter will activate
      });
    });
  });

/*......|| a function to identify if the clinet has added a product more than once ||......*/
function addToCart(item) {
  let numericPrice = parseInt(item.price.replace(/[, T]/g, ""), 10); //removing T from item.price to make it a integer

  if (cart[item.name]) {
    cart[item.name].quantity += 1; //if the cart already has an item with the same name, it will add +1 to the quantity in our cart object
  } else {
    cart[item.name] = {
      price: numericPrice,
      quantity: 1, //if the item dosent exist in the object cart, this else will add it with 1 quantity
    };
  }

  renderCart(); //rendering the cart with a function
}

/*......|| function to remove a product ||......*/
function removeFromCart(name) {
  if (cart[name]) {
    cart[name].quantity -= 1; //if our products quantity is bigger than 1, the quantity will be minused by 1
    if (cart[name].quantity <= 0) {
      delete cart[name]; // remove product entirely if 0 left
    }
  }
  renderCart();
}

/*......|| function to render table to stop duping and keep the total ||......*/
function renderCart() {
  table.innerHTML = ""; // emptien the cart once to prevent duping

  let grandTotal = 0; //seting our defualt total to zero

  for (let name in cart) {
    let row = table.insertRow(); //function insertrow() adds a tr to our table variable

    let nameCell = row.insertCell(0); //function insertcell() add a td to the previous added tr
    let priceCell = row.insertCell(1); // same with here and the next line
    let removeCell = row.insertCell(2);
    // the numbers infront of insertcell indicate our index
    let item = cart[name]; //pouring our product name as item
    let total = item.price * item.quantity; //this line serches the cart and multiplies price and quantity to give us a total for onr item only
    // total is only for one product, later at line 122 we add all teh totals we have and name it a grandtotal
    nameCell.textContent = `${name} x${item.quantity}`; //here fill the td made by insertcell(), ${} is used to take a js variable oe string and show it in html
    priceCell.textContent = total.toLocaleString() + " T"; //earlier we made total an integer so we can multiply it by our quantity, here we use tolocalestring() to make that integer back to a string, + "" the content we enter in double quatation will be added to the integer, making it a string

    /*......|| variables for remove button and the addeventlistener ||......*/
    let removeBtn = document.createElement("button"); // creating a button and naming it removebtn
    removeBtn.textContent = "−"; //indicating that removebtns content is a minus sign (can be changed)
    removeBtn.style.cursor = "pointer"; //whenever we hover the removebtn, our cursor becomes a pointer
    removeBtn.addEventListener("click", () => removeFromCart(name)); //addeventlistener to the removebtn, performing the function at line 85

    removeCell.appendChild(removeBtn); // we indicate that removebtn is the child of removecell, the td we added at line 106

    grandTotal += total; //explained at line 110
  }

  /*......|| if and else to keep track of our total and to show it ||......*/
  if (grandTotal > 0) {
    let totalRow = table.insertRow();
    let labelCell = totalRow.insertCell(0);
    let valueCell = totalRow.insertCell(1);
    // if grandtotal was bigger than zero (we had at least one product in our cart) this if will create a new tr and two new tds with the same method as before naming one labelcell and the other value cell
    labelCell.textContent = "Total";
    labelCell.style.fontWeight = "bold";
    //labelcell text cantains "Total" and teh next line makes it bold

    valueCell.textContent = grandTotal.toLocaleString() + " T";
    valueCell.style.fontWeight = "bold";
    //turning grandtotal to a string (explained at line 113) and making it bold
  }
}
document.addEventListener("DOMContentLoaded", function () {
  let submitButton = document.getElementById("submit");
  submitButton.addEventListener("click", submitOrders);
});
//DOMContentLoaded is wrapper, wrappers are used to protect and control timing, becuase our button is at the end and every code executes at once, js code happens before html parsing, so when let submitButton = document.getElementById('submit'); executes, there may be no button loaded with the id submit, so js will aoutomaticlly conider teh code and variable null thus the code wont work, but DOMContentLoader makes the addeventlistener wait until the html is parsed fully and executes after
function submitOrders() {
  let pSubmit = document.querySelector(".psubmit");
  if (table.innerHTML === "") {
    setTimeout(() => {
      pSubmit.textContent = "please fill your cart with at least one product!";
      setTimeout(() => {
        pSubmit.textContent = "";
      }, 7000);
    }, 1000);
  } else {
    setTimeout(() => {
      pSubmit.textContent = "your order has been submitted please wait";
      setTimeout(() => {
        pSubmit.textContent = "thank you for using us";
        setTimeout(() => {
          pSubmit.textContent = "";
          emptyCart();
        }, 5000);
      }, 10000);
    }, 1000);
  }
}
function emptyCart() {
  cart = [];
  renderCart();
}
/* 
item and index parameters
at first step index = 0
and item = first string in an object or array
so in the object
fruits {"banana" , "strawberry" , "apple"}
console.log("At position ${index}, I have ${item}");
first logged sentence = at position 0, i have banana
item 1 = banana
index 0 = integer 0
second logged sentence = at position 1, i have strawberry
item 2 = strawberry
index 1 = integer 1
and so on
but if i were to use console.log("At position ${index + 1}, I have ${item}");
index 0 = 1
thats why i used index + 1 and item parameter at every function except for the rendercart
head + (index + 1) => head1 but head + (index) => head0
*/
let Name = document.querySelector(".Name");
let Ing = document.querySelector(".Ing");
let Pri = document.querySelector(".Pri");
let Img = document.querySelector(".Img");
let submit = document.querySelector(".Submit");
let para = document.querySelector(".pForm")
submit.addEventListener("click", function () {
  if (Name.value && Ing.value && Pri.value && Img.value) {
    cardCreate();
  } else {
   
    setTimeout(() => {
      para.textContent = "please fill the forms" ;
      setTimeout(() => {
        para.textContent = "" ;
      }, 5000); 
    }, 1000);
  }
});
function cardCreate() {
  const cards = document.querySelector(".cards-container");

  const itemName = Name.value.trim();
  const itemIng = Ing.value.trim();
  const itemPrice = Pri.value.trim();
  const itemImg = Img.value.trim();
  
  const card = document.createElement("div");
  card.classList.add("card"); 
  card.innerHTML = `
    <div class="card-header">
      <img src="${itemImg}" alt="" style="height: 150px; width: 300px;">
      <p>${itemName}</p>
      <div class="card-body">
        <p>${itemIng}</p>
        <div class="card-footer">
          <p>${itemPrice} T</p>
        </div>
      </div>
    </div>
    <button class="button">add to cart</button>
  `;
  
  
  cards.appendChild(card);

 
  const button = card.querySelector(".button");
  button.addEventListener("click", () => {
    const item = {
      name: itemName,
      ingredients: itemIng,
      price: itemPrice
    };
    
    if (cart[item.name]) {
      cart[item.name].quantity += 1;
    } else {
      cart[item.name] = {
        price: item.price,
        quantity: 1
      };
    }
    renderCart(); 
  });

  Name.value = "";
  Ing.value = "";
  Pri.value = "";
  Img.value = "";
}
