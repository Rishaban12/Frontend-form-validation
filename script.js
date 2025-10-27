const form=document.querySelector('#form');   
const alienname=document.querySelector('#alienname');  
const planet=document.querySelector('#planet');  
const alientype=document.querySelector('#alientype');  
const entry=document.querySelector('#entry');
const powers=document.querySelector('#powers'); 


form.addEventListener('submit',(e)=>{
      e.preventDefault(); 
    if(validateInputs()){
         const aliennameval=alienname.value.trim();
    const planetval=planet.value.trim();
    const alientypeval=alientype.value.trim();
    const entryval=entry.value.trim();
    const powersval=powers.value.trim();
    
             alert(
            "Registration Successful\n\n" +
            "AlienName: " + aliennameval + "\n" +
            "AlienType: " + alientypeval + "\n" +
            "Planet: " + planetval + "\n" +
            "Powers: " + powersval+ "\n" +
            "EntryPass: " + entryval + "\n" 
           
        );
            form.reset();
    }
})
function validateInputs(){
    const aliennameval=alienname.value.trim();
    const planetval=planet.value.trim();
    const alientypeval=alientype.value.trim();
    const entryval=entry.value.trim();
    const powersval=powers.value.trim();
    let success=true;

    if(aliennameval===''){
        success=false;
        setError(alienname,'AlienName is required');
    }else{
        setSuccess(alienname);
    }

    if(alientypeval===''){
        success=false;
        setError(alientype,'Alientype is required');
    }else{
        setSuccess(alientype);
    }

    if(powersval===''){
        success=false;
        setError(powers,'Powers is required');
    }else{
        setSuccess(powers);
    }

    if(planetval===''){
        success=false;
        setError(planet,'Planet is required');
    }else{
        setSuccess(planet);
    }
  if(entryval===''){
    success=false;
    setError(entry,'Entry is required');
  }
    else if(entryval.length<8){
    success=false;
    setError(entry,'Entry pass is atleat 8 characters');
 
 }else if(!validateEntry(entryval)){
    success=false;
    setError(entry,'Please enter valid entry pass');
 }
 
 else{
    setSuccess(entry);
 }
 return success;

}
function setError(element,message){
    const inputGroup=element.parentElement;
    const errorElement=inputGroup.querySelector('.error');

    errorElement.innerText=message;
       inputGroup.classList.add('success');
    inputGroup.classList.remove('error');
 
}
function setSuccess(element){
    const inputGroup=element.parentElement;
    const errorElement=inputGroup.querySelector('.error');

    errorElement.innerText='';
       inputGroup.classList.add('success');
    inputGroup.classList.remove('error');
  
}
const validateEntry = (entry) => {
  return /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/.test(entry);
};

