function add(num, num2) {
    return num + num2;
}

function sub(num, num2) {
    return num - num2;
}
const getUser = () => {
    return {
        'name' : "Laxmikant",
        'Age' : 20
    };
}

module.exports = {
    add,
    sub,
    getUser,
};



// exports.add = add;
// exports.sub = sub;

// exports.add = (a, b) => a + b;
// exports.sub = (a, b) => a - b;
// exports.getUser = getUser();