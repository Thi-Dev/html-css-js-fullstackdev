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

  if (Number(selectedOperation) === 1) {
    result = 1 * valueOfFirstNumberInput + 1 * valueOfSecondNumberInput;
  } else if (Number(selectedOperation) == 2) {
    result = Number(valueOfFirstNumberInput) - Number(valueOfSecondNumberInput);
  } else if (Number(selectedOperation) === 3) {
    result = Number(valueOfFirstNumberInput) * Number(valueOfSecondNumberInput);
  } else if (Number(selectedOperation) === 4) {
    result = Number(valueOfFirstNumberInput) / Number(valueOfSecondNumberInput);
  } else {
    result = Number(valueOfFirstNumberInput) % Number(valueOfSecondNumberInput);
  }
  console.log("result" + result);

  const name = document.getElementById("name");
  const valueOfnameInput = name.value;
  console.log(`Name : ${valueOfnameInput} ${result}`);

  //initial
  const firstNameAndLastName = valueOfnameInput.split(" ");
  const initiales = `${firstNameAndLastName[0][0]}${firstNameAndLastName[0][1]}`;

  // Concaténation

  let nameAndResult = valueOfnameInput + " " + result;
  nameAndResult = `${initiales.toUpperCase()} ${result}`;

  // longueur d'une chaine
  const lenght = nameAndResult.length;
  console.log(lenght);

  document.getElementById("result").innerHTML = nameAndResult;
}
