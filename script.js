function generateArray() {
    const arr = Array.from({ length: 20 }, () => Math.floor(Math.random() * 101) - 50);
    const positives = arr.filter(x => x > 0).length;
    const negatives = arr.filter(x => x < 0).length;
    const zeros = arr.filter(x => x === 0).length;
    const sum = arr.reduce((a, b) => a + b, 0);
    const avg = (sum / arr.length).toFixed(2);
    const evens = arr.filter(x => x % 2 === 0);
    const max = Math.max(...arr);
    const min = Math.min(...arr);

    document.getElementById("result").innerHTML = `
        <p>Масив: [${arr.join(", ")}]</p>
        <p>Додатних: ${positives}, Від’ємних: ${negatives}, Нулів: ${zeros}</p>
        <p>Сума: ${sum}</p>
        <p>Середнє арифметичне: ${avg}</p>
        <p>Парні числа: [${evens.join(", ")}]</p>
        <p>Максимум: ${max}, Мінімум: ${min}</p>
    `;
}
