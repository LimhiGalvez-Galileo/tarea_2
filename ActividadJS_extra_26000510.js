let nombre = prompt ("Ingrese Porfavor su nombre")
let carnet = prompt ("Ingrese Porfavor su Numero de Carnet")

let jugar = true

while (jugar) {
  let num_compu = Math.floor(Math.random() *9)+1
  let num_user

  do {
      num_user = parseInt (prompt("Ingrese un numero del 3 - 6"))

  } while (num_user <3 || num_user >6)
      let num_eleccion = prompt ("¿Su número es MAYOR, MENOR o IGUAL al de la computadora").toLowerCase ()
      let correcto = false

      if ( 
              num_user > num_compu && num_eleccion == "Mayor" ||
              num_user < num_compu && num_eleccion == "Menor" ||
              num_user == num_compu && num_eleccion == "Igual" 
      ) {
        correcto = true
        }
      
      let display = `La computadora eligio ${num_compu} / Usted escogio ${num_user} `
      
      if (correcto) {
      display += "\nDefinitivamente Acerto"
      
      } else {
        display += "\nTotal Failure"
      }
      alert (display)

      let otra = prompt ("Desea intentar otra vez? (SI/NO)").toUpperCase()

  if (otra != "SI") {

    alert (`Gracias por Jugar. \nNombre: ${nombre}\nCarnet: ${carnet}` )

    jugar = false
  }
      
      

  

}  