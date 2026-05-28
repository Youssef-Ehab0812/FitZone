function calculateBMI(){

      let height = document.getElementById("height").value / 100;
      let weight = document.getElementById("weight").value;

      let bmi = weight / (height * height);

      let result = document.getElementById("result");

      if(!height || !weight){

        result.innerHTML = "Please enter height and weight";
        result.style.color = "white";

        return;

      }

      bmi = bmi.toFixed(1);

      if(bmi < 18.5){

        result.innerHTML = `Your BMI is ${bmi} - Underweight`;
        result.style.color = "#00bfff";

      }

      else if(bmi >= 18.5 && bmi < 25){

        result.innerHTML = `Your BMI is ${bmi} - Normal Weight`;
        result.style.color = "#00ff88";

      }

      else if(bmi >= 25 && bmi < 30){

        result.innerHTML = `Your BMI is ${bmi} - Overweight`;
        result.style.color = "#ffcc00";

      }

      else{

        result.innerHTML = `Your BMI is ${bmi} - Obese`;
        result.style.color = "#ff3c00";

      }

    }
