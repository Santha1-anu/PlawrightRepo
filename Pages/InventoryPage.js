export class InventoryPage
{
    constructor(page){
    this.page=page
    this.addtocart=page.locator("//button[@name='add-to-cart-sauce-labs-backpack']")
    this.container=page.locator("//a[@class='shopping_cart_link']")
    this.checkout=page.locator("//button[@class='btn btn_action btn_medium checkout_button ']")
    this.firstname=page.locator('#first-name')
    this.lastname=page.locator('#last-name')
    this.postcode=page.locator('#postal-code')
    this.continu=page.locator('#continue')
    this.fnsh=page.locator("//button[@class='btn btn_action btn_medium cart_button']")

    }
    async addProduct(Fname,Lname,Pin){
        await this.addtocart.click()
        await this.container.click()
        await this.checkout.click()
        await this.firstname.fill(Fname)
        await this.lastname.fill(Lname)
        await this.postcode.fill(Pin)
        await this.continu.click()
        await this.fnsh.click()

    }


}