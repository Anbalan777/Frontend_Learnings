class User
{
    name="RamKuamr";
    age=24;
    static year=2027;
    #passkey;
    constructor(name,age)
    {
        this.name=name; 
        this.age=age;

    }

     display()
    {
        console.log(this.name);
        console.log(this.age);
    }
    getpasskey()
    {
        return this.#passkey;
    }
    set setpasskey(passkey)
    {
        this.#passkey=passkey;
    }
}

let user=new User();
let user1=new User("Ravi",25);


user.display(); 
user1.display(); 
user1.setpasskey="$Ik2062006."; // Setting the private passkey using setter method
console.log(user1.getpasskey()); // This will throw an error because passkey is private


class User
{
    #age;
    Name;
    constructor(name)
    {
        this.Name=name;
    
    }
    get age()
    {
        return this.#age;
    }
    set aage(age)
    {
        this.#age=age;
    }
}
let u1=new User("Ram");
u1.aage=17;
console.log(u1.age);
