function update (instance, properties, context) {
    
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
        darkMode: properties.darkmode,
        minDate: minDate.format(properties.format),
    	maxDate: maxDate.format(properties.format),
        minDays: properties.minDays,
    	maxDays: properties.maxDays,
        format: properties.format,
        repick: true,

        // publishState not required since can update bubble input element directly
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
    }
    
    var picker = new Lightpick(config);
    
    firstInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            picker.hide();
            
            // publishState not required since can update bubble input element directly
            // instance.publishState("startDate", picker.getStartDate().toDate());
        }
        
    });
    
    if (properties.secondinputid!==null){
        secondInput.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                picker.hide();

                // publishState not required since can update bubble input element directly
                // instance.publishState("endDate", picker.getEndDate().toDate());
            }
        });
    }


}