export class Product {

    constructor(productName,price){

        this.productName=productName;
        this.price = price;
    }

    displayProductDetails(){

        console.log(`product : ${this.productName}`);
        console.log(`Price : ${this.price}`);
    }

}