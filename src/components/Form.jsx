import React,{useState} from "react";

const Form=()=>{

    const [formData,setFormData]=useState({
        firstName : "",
        lastName : "",
        email : "",
        country : "india",
        streetAddress : "",
        city : "",
        state : "",
        zipCode : "",
        comments: true,
        candidates: false,
        offers: false,
        pushNotifications : "same as email"
    })

    function inputChangeHandler(event){
        const {name, type, value, checked} = event.target;

        setFormData(prevState => {
            return({
                ...prevState,
                [name] : type === 'checkbox' ? checked : value
            })
        });
    }

    function submitHandler(event){
        event.preventDefault();
        console.log(formData);

        let data = Object.keys(formData).map((key) => `${key} = ${formData[key]}`);
        // join() returns an array as a string
        data = data.join(" \n");
        alert(data);
    }

 
    return(
        <form className="max-w-[1080px] select-none border-r p-5 pb-8 px-8 shadow-xl border-r border-white/40 border-b bg-white/22 backdrop-blur-sm  w-9/10 mx-auto rounded-xl m-10">
            {/* texts */}
            <fieldset className="">
                <legend className="mx-auto text-3xl px-3 text-white font-semibold drop-shadow-sm">FORM</legend>
                <label htmlFor="firstName" className="font-normal ">First name</label>
                <input type="text" name="firstName" id="firstName" onChange={inputChangeHandler} value={formData.firstName} required className="block  outline-none border text-white p-2 my-2 border border-gray-400 rounded-md w-full border-b-blue-300 shadow-sm autofill:shadow-[inset_0_0_0px_1000px_transaprent] autofill:text-fill-white" placeholder="Pranay" />
                
                <label htmlFor="lastName" className="font-normal">Last name</label>
                <input type="text" name="lastName" id="lastName" onChange={inputChangeHandler} value={formData.lastName} required className="block border outline-none text-white p-2 my-2 border border-gray-400 rounded-md w-full border-b-blue-300 shadow-sm " placeholder="Gupta" />
                
                <label htmlFor="email" className="font-normal">Email address</label>
                <input type="email" name="email" id="email" onChange={inputChangeHandler} value={formData.email} required className="block border p-2 my-2 outline-none text-white border border-gray-400 rounded-md w-full border-b-blue-300 shadow-sm " placeholder="pgupta@duck.com" />
                
                <label htmlFor="country" className="font-normal">Country</label>
                <select name="country" id="country" onChange={inputChangeHandler} value={formData.country} required className="block autofill:shadow-[inset_0_0_0px_1000px_transaprent] border text-white p-2 my-2 outline-none border border-gray-400 mr-5 rounded-md w-full border-b-blue-300 shadow-sm block ">
                    <option value="india" className="bg-gray-900 text-white">India</option>
                    <option value="united states" className="bg-gray-900 text-white">United States</option>
                    <option value="canada" className="bg-gray-900 text-white">Canada</option>
                    <option value="mexico" className="bg-gray-900 ext-white">Mexico</option>
                </select>
                
                <label htmlFor="streetAddress" className="font-normal">Street address</label>
                <input type="text" name="streetAddress" id="streetaddress" onChange={inputChangeHandler} value={formData.streetAddress} required className="block border p-2 my-2 outline-none text-white border border-gray-400 rounded-md w-full border-b-blue-300 shadow-sm " placeholder="1234 Main St" />
                
                <label htmlFor="city" className="font-normal">City</label>
                <input type="text" name="city" id="city" onChange={inputChangeHandler} value={formData.city} required className="block border p-2 my-2 outline-none border text-white border-gray-400 rounded-md w-full border-b-blue-300 shadow-sm " placeholder="Asansol" />
                
                <label htmlFor="state" className="font-normal">State/Province</label>
                <input type="text" name="state" id="state" onChange={inputChangeHandler} value={formData.state} required className="block border p-2 my-2 outline-none border text-white border-gray-400 rounded-md w-full border-b-blue-300 shadow-sm " placeholder="West Bengal" />

                <label htmlFor="zip" className="font-normal">ZIP/Postal code</label>
                <input type="text" name="zipCode" id="zip" onChange={inputChangeHandler} value={formData.zipCode} required className="block border p-2 my-2 outline-none border text-white border-gray-400 rounded-md w-full border-b-blue-300 shadow-sm " placeholder="713301" />
            </fieldset>
            {/* checkboxes */}
            <fieldset className="my-2">
                <legend className="font-semibold my-1">By Email</legend>

                <input type="checkbox" name="comments" id="comments" className="" onChange={inputChangeHandler} checked={formData.comments} />
                <label htmlFor="comments" className="">
                    <h3 className="inline mx-2 font-normal text-white" >Comments</h3>
                    <p className="mx-5 font-thin text-[.8rem] mt-1 text-gray-300">Get notified when someone posts a comment on a posting.</p>
                </label>

                <input type="checkbox" name="candidates"  id="candidates" className="mt-4" onChange={inputChangeHandler} checked={formData.candidates} />
                <label htmlFor="candidates">
                    <h3 className="inline mx-2 font-normal text-white">Candidates</h3>
                    <p className="mx-5 font-thin text-[.8rem] mt-1 text-gray-300">Get notified when a candidate applies for a job</p>
                </label>

                <input type="checkbox" name="offers" id="offers" onChange={inputChangeHandler} checked={formData.offers} />
                <label htmlFor="offers" className="mb-4">
                    <h3 className="inline mx-2 text-white font-normal">Offers</h3>
                    <p className="mx-5 font-thin text-[.8rem] mt-1 text-gray-300">Get notified when a candidate accepts or rejects an offer.</p>
                </label>
            </fieldset >
            {/* push notifications */}
            <span>
                <h3 className="inline font-normal text-white">Push Notifications</h3>
                <p className=" font-thin text-[.8rem] mt-1 text-gray-300">These are delivered via SMS to your mobile phone</p>
                
                <input type="radio" name="pushNotifications" id="pushEverything" className="mt-4" onChange={inputChangeHandler} value={"everything"}  checked={formData.pushNotifications==="everything"}/>
                <label htmlFor="pushEverything" className="mx-2 text-[.9rem]">Everything</label>

                <br />
                <input type="radio" name="pushNotifications" id="pushEmail" className="mt-2" onChange={inputChangeHandler} value={"same as email"}  checked={formData.pushNotifications==="same as email"} />
                <label htmlFor="pushEmail" className="mx-2 text-[.9rem]">Same as Email</label>

                <br />
                <input type="radio" name="pushNotifications" id="pushNothing" className="mt-2" onChange={inputChangeHandler} value={"No push notifications"}  checked={formData.pushNotifications==="No push notifications"} />
                <label htmlFor="pushNothing" className="mx-2 text-[.9rem]">No Push Notifications</label>
            </span>
            {/* submit button */}
            <button className="block mt-5 px-3 py-1.5 bg-blue-500 rounded-md text-white transition-all duration-300 hover:shadow-[0px_0px_6px_rgba(0,125,253,2)]" onClick={submitHandler} type="submit"> Save</button>

            
        </form>
    )
}


export default Form