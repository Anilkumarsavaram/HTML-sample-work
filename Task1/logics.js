let courses = ["javascript", "python", "java", "c++", "reactjs", "angular", "nodejs"];
        courses.filter(course => course =="java")
                .forEach(course => console.log(course));
   
   
   
   
   
   
   
   // let val =[22,4,10,12,44,66,88];
      // let even = val.every(va => va%2==0);
      // let odd = val.some(va => va%2 !=0);
      // console.log("Are all values even  " + even);
      // console.log("Is there any odd value  " + odd);    
     
     
     //  let letters = ["Rama", "Ravi", "Raja", "Sita", "Rana", "Ramu", "Lata", "Rony"];
      //       letters.filter(letter => letter.endsWith("a") && letter.length === 4)
      //               .forEach(letter => console.log(letter));



      // let values = [10, 23, 45, 67, 89, 12, 34, 56, 78, 90];
      //     values.filter(value => value <60)
      //           .map(value => value +100)
      //           .forEach(value => console.log(value));





            //   let names = ["Rama", "Ravi", "Raja", "Sita", "Rana", "Ramu", "Lata", "Rony"];   
            // for(let i=0; i<names.length; i++)
            //   {
            //     if((names[i][0]=="R" || names[i][0] =="r") && names[i].length ==4)                              ///(names[i].length == 4 && names[names.length-1] =="a")
            //     {
            //       console.log(names[i]);
            //     }
            //     else{
            //       console.log("no match found");
            //     }
            //   }


            
            
            
            
            
            
            
            
            
            
            
            
            function dollartoinrconvert()
            {
               let dollar = document.getElementById("dollar").value;
               let Result =dollar * 85.5;
               document.getElementById("inr").value =Result.toFixed(2)
            }
            function Converttocelsius()
            {
                let fah = document.getElementById("fah").value;
                let Result = (fah-32)*5/9;
                document.getElementById("cel").value = Result.toFixed(2);
            }

            function addtwonumber()
            {
                let num1 =document.getElementById("num1").value;
                let num2 =document.getElementById("num2").value;
                let n1 =parseFloat(num1);
                let n2 =parseFloat(num2);

                let Result =n1-n2;
                document.getElementById("result").value =Result;
            }


              function calculateMarks()
            {
            // Get subject marks
            let math = parseFloat(document.getElementById("math").value);
            let sci = parseFloat(document.getElementById("sci").value);
            let soc = parseFloat(document.getElementById("soc").value);

            // Calculate total and average
            let total = math + sci + soc;
            let avg = total / 3;

           // Determine grade
            let grade = "";
            if (avg >= 90)
             grade = "A+";
            else if (avg >= 80)
            grade = "A";
            else if (avg >= 70)
            grade = "B";
            else if (avg >= 60)
            grade = "C";
            else if (avg >= 50)
            grade = "D";
            else
            grade = "Fail";

            // Display results
            document.getElementById("total").value = total;
            document.getElementById("avg").value = avg.toFixed(2);
            document.getElementById("grade").value = grade;
            }



             function handleDoubleClick()
            {
                document.getElementById("dblclickmsg").innerHTML = "You double-clicked the button!";
            }




             
        // Example exchange rate
      const rate = 84; // 1 USD = 84 INR

      function convertToINR()
      {
        let usd = document.getElementById("usd").value;
         
        if (usd !== "") 
        {
          document.getElementById("inr").value = (usd * rate).toFixed(2);
        } else 
        {
          document.getElementById("inr").value = "";
        }
      }

      function convertToUSD()
      {
        let inr = document.getElementById("inr").value;
    
        if (inr !== "") 
        {
          document.getElementById("usd").value = (inr / rate).toFixed(2);
        } else 
        {
          document.getElementById("usd").value = "";
        }
      }
      


      function validateform()
      {

            let name =document.getElementById("proname").value.trim();
            let proprice =document.getElementById("proprice").value.trim();
            let category =document.getElementById("procategory").value.trim();
            let promfd =document.getElementById("promfd").value.trim();
            let proexp =document.getElementById("proexp").value.trim();
            let prodes =document.getElementById("prodes").value.trim();


            let price =parseFloat(proprice);
            let mfd =new Date(promfd);
            let exp =new Date(proexp);

            document.getElementById("nameerror").innerText ="";
            document.getElementById("priceerror").innerText ="";
            document.getElementById("categoryerror").innerText ="";
            document.getElementById("mfderror").innerText ="";
            document.getElementById("expairerror").innerText ="";
            document.getElementById("deserror").innerText ="";

            let Isvalid =true;

            if(name ===""){ 
                document.getElementById("nameerror").innerText ="Please enter product name";
                Isvalid =false;
            }
            if(isNaN(price) || price <= 0){
                document.getElementById("priceerror").innerText ="Please enter valid product price";
                Isvalid =false; 
            }
            if(category ==""){
                document.getElementById("categoryerror").innerText ="Please select product category";
                Isvalid =false;     
            }
            if(mfd ==""){
                document.getElementById("mfderror").innerText ="Please enter manufacturing date";
                Isvalid =false;     
            }
           if (exp === "") {
            document.getElementById("expaireerror").innerText = "Please select expiry date";
            Isvalid = false;

            } else if (mfddate && expairdate && mfddate >= exp) {
                document.getElementById("expaireerror").innerText = "Expiry date must be after manufacture date";
                Isvalid = false;
            }

            if (prodes.length === 0 || prodes.length > 100) {
                document.getElementById("deserror").innerText = "Description must be between 1 and 100 characters";
                Isvalid = false;
            }



            return Isvalid;

      }








     