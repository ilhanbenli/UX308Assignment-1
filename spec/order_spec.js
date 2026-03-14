import { handleInput, clearInput } from '../Order.js';

describe("Tests all stages of an order", function () {
    beforeEach(function () {
        clearInput();
    });

    it("test welcoming message", function () {
        const aResults = handleInput("hello");
        expect(aResults[0]).toBe("Welcome to Idilor Takeout in Mississauga!");
    });

    it("test full pizza order with an upsell drink", function () {
        handleInput("hello"); // welcoming
        
        let aResults = handleInput("pizza"); // item selection
        expect(aResults[0]).toBe("Great choice! What size pizza? (Small, Medium, Large)");
        
        aResults = handleInput("Large"); // size selection
        expect(aResults[0]).toBe("What topping would you like? (Pepperoni, Veggie, Cheese)");
        
        aResults = handleInput("Pepperoni"); // attribute selection
        expect(aResults[0]).toBe("Would you like to add a refreshing drink for just $2? (Yes/No)");
        
        aResults = handleInput("yes"); // upsell selection
        expect(aResults[0]).toBe("What drink would you like? (Coke, Sprite, Water)");
        
        aResults = handleInput("Coke"); // drink selection
        expect(aResults[0]).toBe("Perfect. You ordered a Large Pizza with Pepperoni, and a Coke.");
    });

    it("test full poutine order with NO upsell", function () {
        handleInput("hello"); // welcoming
        
        let aResults = handleInput("poutine"); // item selection
        expect(aResults[0]).toBe("Awesome! What size poutine? (Regular, Large)");
        
        aResults = handleInput("Regular"); // size selection
        expect(aResults[0]).toBe("What style of poutine? (Classic, Pulled Pork)");
        
        aResults = handleInput("Classic"); // attribute selection
        expect(aResults[0]).toBe("Would you like to add a refreshing drink for just $2? (Yes/No)");
        
        aResults = handleInput("no"); // upsell selection
        expect(aResults[0]).toBe("Perfect. You ordered a Regular Poutine with Classic.");
    });
});