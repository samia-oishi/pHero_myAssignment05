# pHero_myAssignment05

1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

   Ans: The differences are:

   getElementById returns its an object using its ID,

   getElementsByClassName returns its an element using its class name,

   querySelector returns the first element for a given css selector,

   querySelectorAll returns the list of all the elements for a given css selector.

2. How do you create and insert a new element into the DOM?

   Ans: We can create a DOM element using "document.createElement("elementName");" and storing it into a variable.

   Then we can insert it using "appendChild(variableName);".

3. What is Event Bubbling and how does it work?

   Ans: Event bubbling is the concept where when an event happens for a child, it then affects the parent and so on until the root is reached.

   For example: if i set click-events on two buttons - one for the parent, other for the child and then go on to click the child button, in the console we will see that at first the child button click occured but along with it the parent button click also occured. This is event bubbling.

4. What is Event Delegation in JavaScript? Why is it useful?

   Ans: Event delegation is the technique of adding event listeners to a parent element so that the child element can also inherit it.

   This is useful in cases where there are many child elements as it saves time and makes it easier to handle the element events.

5. What is the difference between preventDefault() and stopPropagation() methods?

   Ans: The differences are:

   preventDefault() is for preventing default browser actions.

   stopPropagation() is for stopping event bubbling.
