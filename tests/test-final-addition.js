const { addInitialState } = require("../src/chacha20");

const initialState = [
    100, 200, 300
];

const workingState = [
    10, 20, 30
];

const result = addInitialState(
    initialState,
    workingState
);

console.log(result);