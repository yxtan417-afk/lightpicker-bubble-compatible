function initialize (instance, context) {
    instance.data.runOnce = false;

}

function update (instance, properties, context) {
    
    // console.log(testUpdate)
    const maxDate = moment(properties.maxDate);
    const minDate = moment(properties.minDate);
    const firstInput = document.getElementById(properties.firstInputId);
    const secondInput = document.getElementById(properties.secondInputId);
    
    function getMomentFormat(firstDay) {
        switch (firstDay) {
            case "1":
                return 1;
            case "2":
                return 2;
            case "3":
                return 3;
            case "4":
                return 4;
            case "5":
                return 5;
            case "6":
                return 6;
            case "7":
                return 7;
            default:
                return 1;
                                   }
    }
    
    let config = { 
        field: document.getElementById(properties.firstInputId),
        singleDate: properties.singleInput,
        firstDay: getMomentFormat(properties.firstDay),
        darkMode: properties.darkMode,
        minDate: minDate.format(properties.format),
    	maxDate: maxDate.format(properties.format),
        minDays: properties.minDays,
    	maxDays: properties.maxDays,
        format: properties.format,
        repick: true,
        footer: true,
        resetButton: true,
        /* onSelect: function(start, end){

            if (start !== null){
                let startDate = start.toDate();
                instance.publishState("startDate", startDate);
            }
            if (end !== null){
                let endDate = end.toDate();
                instance.publishState("endDate", endDate);
            }   
        }*/
   
    };
    

    if (!properties.singleInput && properties.secondInputId!==null) {
        config.secondField = document.getElementById(properties.secondInputId);
        config.footer= true;
        config.resetButton= true;
        config.applyButton= true;
    }
    
    if (!instance.data.runOnce){ 
        
        var picker = new Lightpick(config);
        
        instance.data.picker = picker;
        firstInput.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                picker.hide();
                // instance.publishState("startDate", picker.getStartDate().toDate());
            }
        });
        
        /*if (firstInput) {
            firstInput.addEventListener('input', (event) => {
                const value = event.target.value; // get current input value
                const valid = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/.test(value);
                console.log(valid); // call your custom function in real time
                if (valid){
                    picker.setDate(value);
                    picker.syncFields();
                    updateDates(picker, config);
                }
            });
        }*/
    
        if (properties.secondInputId!==null){
            secondInput.addEventListener('keydown', function(event) {
                if (event.key === 'Enter') {
                    picker.hide();
                    // instance.publishState("endDate", picker.getEndDate().toDate());
                }
            });
        }
        
        instance.data.runOnce = true;
    }
    
    // console.log(config)
    
    instance.data.picker.updateConfig(config);


}