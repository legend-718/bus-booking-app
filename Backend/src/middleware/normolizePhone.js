function normolizePhone(value) {
    if(typeof value !== "string") {
        return null;
    }

    const phone = value.replace(/[\s-]/g, "");

    return /^(\+855|0)\d{8,9}$/.test(phone) ? phone : null;
}

module.exports = { normolizePhone };