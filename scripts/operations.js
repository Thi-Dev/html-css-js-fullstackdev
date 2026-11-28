function calculer(event) {
  event.preventDefault();
  console.log("effectuer un calcul");
  const FirstNumberInput = document.getElementById("firstNumber");
  const valueOfFirstNumberInput = FirstNumberInput.value;
  console.log(valueOfFirstNumberInput);

  const secondNumberInput = document.getElementById("secondNumber");
  const valueOfSecondNumberInput = secondNumberInput.value;
  console.log(valueOfSecondNumberInput);

  const operation = document.getElementById("operation");
  const selectedOperation = operation.value;
  console.log(selectedOperation);

  let result = 0;

  if (selectedOperation == 1) {
    result = 1 * valueOfFirstNumberInput + 1 * valueOfSecondNumberInput;
  } else if (selectedOperation == 2) {
    result = Number(valueOfFirstNumberInput) - Number(valueOfSecondNumberInput);
  } else if (selectedOperation == 3) {
    result = Number(valueOfFirstNumberInput) * Number(valueOfSecondNumberInput);
  } else if (selectedOperation == 4) {
    result = Number(valueOfFirstNumberInput) / Number(valueOfSecondNumberInput);
  } else {
    result = Number(valueOfFirstNumberInput) % Number(valueOfSecondNumberInput);
  }
  console.log(result);

  document.getElementById("result").innerHTML = result;
}
