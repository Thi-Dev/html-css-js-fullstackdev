function calculer() {
  console.log("effectuer un calcul");
  const FirstNumberInput = document.getElementById("firstNumber");
  const valueOfFirstNumberInput = FirstNumberInput.value;
  console.log(valueOfFirstNumberInput);

  const secondNumberInput = document.getElementById("secondNumber");
  const valueOfSecondNumberInput = secondNumberInput.value;
  console.log(valueOfSecondNumberInput);

  const result = 1 * valueOfFirstNumberInput + 1 * valueOfSecondNumberInput;
  console.log(result);

  document.getElementById("result").innerHTML = result;
}
