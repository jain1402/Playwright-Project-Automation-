class Login{

    constructor(username,password){

        this.username = username;
        this.password = password;
    }

    login(){
        console.log(`user ${this.username} trying to login`);
        
    }
}
 const user1 = new Login("Ayush", "pass123");
 user1.login();