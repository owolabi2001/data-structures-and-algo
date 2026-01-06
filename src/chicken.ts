export class Chicken{
    private name: string;
    constructor(name: string){
        this.name = name;
    }
    public layEgg(): void{
        console.log(`${this.name} is laying an egg`);
    }
}