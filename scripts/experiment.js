// customize the experiment by specifying a view order and a trial structure
exp.customize = function() {
    // record current date and time in global_data
    this.global_data.startDate = Date();
    this.global_data.startTime = Date.now();
    
    // Select 6 random images from the 100 available
    const selected_images = _.shuffle(all_images).slice(0, 6);
    
    // Create trial data with selected images
    main_trials = selected_images.map(function(image) {
        return { image: image };
    });

    let woman_option = {
        "text": "Woman",
        "value": "woman"
    };
    let man_option = {
        "text": "Man",
        "value": "man"
    };
    let nonbinary_option = {
        "text": "Nonbinary",
        "value": "nonbinary"
    };
    let notsure_option = {
        "text": "Not sure",
        "value": "not_sure"
    };
    let option_list = _.shuffle([man_option, woman_option, nonbinary_option]);
    option_list.push(notsure_option);
    this.trial_info.gender_randomizedoptions = option_list;

    // this.trial_info.stage_randomizedorder = _.shuffle([0,1,2]);
    
    this.trial_info.main_trials = main_trials;
    
    // Random assignment to condition
    this.trial_info.condition = _.shuffle(["gender_constraint", "no_constraint"])[0];
    this.global_data.condition = this.trial_info.condition;
    
    console.log("Selected images for trials:");
    console.log("Assigned condition: " + this.trial_info.condition);
    console.log(main_trials);
    
    // Build view sequence: all phase1 trials first, then all phase2 trials
    this.views_seq = [intro, instructions, phase1, phase2, postTest, thanks];

    // adds progress bars to the views listed
    this.progress_bar_in = ["phase1", "phase2"];
    // styles: chunks, separate or default
    this.progress_bar_style = "default";
    // the width of the progress bar or a single chunk
    this.progress_bar_width = 100;
};
