let updatingUI = false;
let Jiajia = null;
let btnSubmit = null;
let textarea = null;
let Edata = null;
// editing test
function createMyComponent() 
{
    // Create a div element
    const div = document.createElement('div');
    // Create the first h6 element
    const h6_1 = document.createElement('h6');
    h6_1.textContent = 'Please Consult';
    div.appendChild(h6_1);
    // Create the second h6 element
    const h6_2 = document.createElement('h6');
    h6_2.textContent = 'The Great Instructor:';
    div.appendChild(h6_2);
    // Create a button element
    const button = document.createElement('button');
    button.id = 'Jiajia';
    button.textContent = 'Jia';
    button.addEventListener('click', onJiaDeclare);
    div.appendChild(button);
  
    // Create button2 element
    const button2 = document.createElement('button');  
    button2.id = 'Duoduo';
    button2.textContent = "Duo";  
    button2.addEventListener('click', onDuoDeclare);
    div.appendChild(button2); // Append button2 to the div
    return div;
}
////////////////////////////////////FUNCTIONS/////////////////////////////////
function updateUI() 
{
    alert("beginning");
    if (updatingUI)
    {
        return;
    }

    updatingUI = true;
    textarea = getTextArea();
    btnSubmit = getSubmitButton();
    renderJiabutton();
    alert("updateui");
    updatingUI = false;
}
function onDuoDeclare() {
//////////////////////////////////////////////
  //Get the textarea element by its id
  textarea = getTextArea();
  btnSubmit = getSubmitButton();
    // Define the sentence you want to insert
    const sentence = "I want you to act as a genome scientist. You will help me with the information for PCR primer design such as identifying the target organism and gene or identifying the DNA sequence. When the user inputs the target organism and gene/DNA sequence, you will put an @@ symbol at the beginning of the organism/gene/DNA sequence and at the end of the organism/gene/DNA sequence. Do not say anything related to or about the PCR after the user types out the target organism and gene or DNA sequence. If they are unsure of the organism or gene then ask for the DNA sequence. The same goes for the organism and gene. Also, please do not say anything about the @@ to the user"
   
    if(textarea)
    {
 
            // Set the textarea's value to the sentence
    textarea.value = sentence;
    // Trigger input event on the textarea to simulate user input
    const inputEvent = new Event("input", { bubbles: true });
    textarea.dispatchEvent(inputEvent);
    
    // // Trigger change event on the te1xtarea if needed
    // const changeEvent = new Event("change", { bubbles: true });
    // textArea.dispatchEvent(changeEvent);
    
    // Enable the button if it's disabled
    
       btnSubmit.disabled = false;
    
        // Trigger a click event on the button to simulate user clicking
        btnSubmit.click();
    }


}
 

function renderJiabutton()
{

        alert("renderJiabutton");
        let div = document.querySelector('div.test');
        if (div)
        {
            div.remove();
        }

        div = document.createElement('div');
        div.className = "test";

      //@@@@@@@@@@@@@@@@@@@ can be removed 

      let divElement = document.createElement('div'); //Creating a div element and declaring it with let
      const selectElement = document.createElement('select');//Creating a select button and declaring 
      //it with const
      var optionsList = [ // Creating what would be in the select button
        "Option 1", 
        "Option 2", 
        "Option 3 Dad ", 
        "Option 4 Mon ",
        "Option 5 Duo", 
        "Option 6 Jia ", 
        "Option 7 Dad ", 
        "Option 8 Mon ",
        "Option 9 Duo", 
        "Option 10 Jia ", 
        "Option 11 Dad ", 
        "Option 12 Mon ",
        "Option 13 Mon ",
        "Option 14 Duo", 
        "Option 15 Jia ", 
        "Option 16 Dad ", 
        "Option 17 Mon ",
        "Option 18 Duo", 
        "Option 19 Jia ", 
        "Option 20 Dad "
    ];
    var optionsList2 = [ // Creating what would be in the select button
    "I purchased some ground beef. However, I suspect it may contain some pork. Can you help me to design a PCR primer to prove my hypothesis?",
"Okay, here is my gene and my organism!",
"Okay, here is my DNA sequence ",
"I would like to tell the difference between two soy products. One of them is genetically modified. Can you help me design a PCR primer?",
"Are you a college student? (Random, off-topic questions)",
"Will AI be able to design PCR primers in the future? (Related, but still off-topic questions)",
"Hey ChatGPT, I need some help with my science fair project. I want to amplify a specific gene fragment, but I'm not sure how to design a PCR primer for it. Can you assist me with that? -High school student",
"Hey ChatGPT, I've been watching some videos about PCR, and I thought it would be cool to try it out myself. The problem is, I have no idea how to design a PCR primer. Can you help me with this, even though I know absolutely nothing about it? -College student with no prior knowledge",
"Hello, ChatGPT! I have an idea for a fun science experiment for my elementary school students. I thought it would be cool to introduce them to DNA using PCR. The thing is, I have no clue how to design a PCR primer, and it needs to be simple enough for kids to understand. Can you help me with this? -Elementary School Teacher",
"Hello, ChatGPT. I'm a farmer, not a biologist, but I've been reading about PCR and how it can help detect plant diseases early. I want to try it on my farm, but I don't even know where to start with designing a PCR primer. Can you assist me with this? -Farmer",
"Hello, ChatGPT! I've recently become quite interested in genetics and DNA. I want to conduct an experiment to explore a hereditary trait in my family, and I think I need to design a PCR primer for it. The problem is, I have no background in biology. Can you help guide me through this process? -Undergraduate student with no experience in Biology",
"Hello, ChatGPT. I'm working on an exciting project in drug development, and I need to design some PCR primers for our gene expression studies. This is a crucial part of our research, and I want to make sure we get it right. Can you assist me with this? -Pharmaceutical Researcher",
"Hello, ChatGPT! I'm out in the field studying a rare and endangered animal species, and I need to design PCR primers for our genetic research. Understanding the genetic diversity of this species is vital for its conservation. Can you lend a hand? -Wildlife Biologist",
"Hello, ChatGPT. I work in quality control at a food processing company, and we're looking to improve our food safety measures. We want to use PCR to detect any potential contaminants in our products. Can you help us design PCR primers for this purpose? -Quality Control Manager",
"Hello, ChatGPT. I'm a forensic analyst, and I'm currently working on a complex criminal case that involves DNA evidence. I need to design PCR primers for the amplification of specific genetic markers to create a DNA profile. Can you assist me with this critical step? -Forensic analyst",
"Hello, ChatGPT. I'm a plant breeder, and I'm working on an important project to develop new crop varieties. To achieve this, I need to identify and amplify specific genetic markers linked to the traits I'm interested in. Can you help me design PCR primers for this purpose? -Plant Breeder",
"Hello, ChatGPT. I'm an archaeologist, and I'm deeply immersed in a project that involves unraveling the genetic secrets of ancient civilizations. To do that, I need to design PCR primers for amplifying ancient DNA from archaeological remains. Can you assist me with this endeavor?",
" Hello, ChatGPT. I'm working on an architectural genetic project that involves engineering microorganisms for our skyscraper's living facade. These organisms are essential for air purification and oxygen production. To ensure everything is working as planned, I need to design PCR primers to verify the presence and stability of the engineered genes within the microbial community on the building's exterior. Can you help me with this unique task? -Architectural Geneticist ",
" Hello, ChatGPT. I'm leading a project to create a sustainable urban neighborhood that relies on renewable energy sources, including biogas generated from organic waste. To ensure the efficiency of our waste-to-energy system, I need to design PCR primers to monitor the microbial communities involved in the anaerobic digestion process. Can you assist me with this? -Green Building Designer "
];
    // Creating a loop and setting the options' text value and text (appearing on the dropdown)
    // i represents the optionlistlength, but it is set to 0
    for (var i = 0; i < optionsList.length; i++) {  
        // Create a new option element
        var optionElement = document.createElement("option");
        
        // Set the value and text of the option from the list
        optionElement.value = optionsList2[i];
        optionElement.text = optionsList[i];

        // Append the option to the select element
        selectElement.appendChild(optionElement);



    }
    selectElement.addEventListener("change", function(event) {
        // Call a function when an option is selected
        handleOptionChange(event.target.value);
        console.log("change");
        const inputEvent = new Event("input", { bubbles: true });
        textarea.dispatchEvent(inputEvent);
        btnSubmit.click();
       
         //event.stopPropagation(); // Stop event propagation to prevent the window.onclick from firing

    });
      div.appendChild(selectElement);
      //@@@@@@@@@@@@@@@@@@@ Finding the location of the textarea
        const textareaParentParent = textarea?.parentElement?.parentElement?.parentElement?.parentElement;
    
        if (textareaParentParent) 
        {
            textareaParentParent.insertBefore(div, textareaParentParent.firstChild);
            div.appendChild(createMyComponent());
        }

}

    //@@@@@@@@@@@@@@@@@@@ can be removed
function handleOptionChange(selectedOption) {
    // You can perform actions based on the selected option here
    //console.log("Selected Option: " + selectedOption);
    console.log("Selected Option: " + selectedOption);
    console.log(document.getElementById("prompt-textarea"));
    // For example, you can alter text associated with the selected option
    document.getElementById("prompt-textarea").textContent = "Selected Option: " + selectedOption;
    
}
    //@@@@@@@@@@@@@@@@@@@ can be removed

window.onload = function () 
{
    alert('onload');
    updateUI();
      
};
function onJiaDeclare() 
{

    alert("renderJiabutton");
    let div = document.querySelector('div.test');
    if (div)
    {
        div.remove();
    }

    div = document.createElement('div');
    div.className = "test";
  
}
function getJiaButton() 
{
    return document.getElementById("Jiajia");
}
function getSubmitButton() 
{
    const textarea = getTextArea();
    return textarea?.parentElement?.querySelector("button");
}
function getTextArea() 
{
    return document.querySelector('textarea');
}
// Ensure you don't overwrite the window.onload function
// Instead, you can add to the existing onload function
window.addEventListener('load', function () 
{
    updateUI();
});
// When the window is unloaded, it will stop monitoring the change of mutation
window.addEventListener('unload', function () {
    // Add any cleanup code here
});
