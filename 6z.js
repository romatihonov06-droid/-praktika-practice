class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    
    calculateArea() {
        return this.width * this.height;
    }
    
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}

const myRectangle = new Rectangle(5, 3);

const area = myRectangle.calculateArea();
const perimeter = myRectangle.calculatePerimeter();

console.log("ПРЯМОУГОЛЬНИК ");
console.log(`Ширина: ${myRectangle.width}`);
console.log(`Высота: ${myRectangle.height}`);
console.log(`Площадь: ${area}`);
console.log(`Периметр: ${perimeter}`);