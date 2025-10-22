import { useState } from 'react'

export default function Admission() {
  const initialValues = {
    name: '',
    email_address: '',
    grade_level_applying_for: 'Grade 1',
    date_of_birth: '',
    contact_number: 0,
    address: '' 
  };
  
  const [formData, setFormData] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({})

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
  const { name, type, value, checked } = e.target
  setFormData((prev) => ({
    ...prev,
    [name]:
      type === "checkbox"
        ? checked
        : type === "number"
        ? value === "" ? "" : Number(value)
        : value,
  }))
}


  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const requiredFields = [
  'name',
  'email_address',
  'grade_level_applying_for',
  'contact_number',
  'address'
]
const newErrors = {}

requiredFields.forEach((name) => {
  const value = formData[name]

  if (
    value === "" || // empty string
    (Array.isArray(value) && value.length === 0) || // empty array
    (typeof value === "boolean" && !value) // explicitly false boolean
  ) {
    newErrors[name] = "This field is required"
  }
})

setFormErrors(newErrors)

if (Object.keys(newErrors).length > 0) {
  setStatus("idle")
  return
}

    try {
      const response = await fetch("https://apiforms.com/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apikey:"9cf16b7f-c464-420f-86e4-490b97153bb6",
          formId: "rsWrr9vW1fHtdCzLWZdO",
          formData: {
            name: formData.name,
            email_address: formData.email_address,
            grade_level_applying_for: formData.grade_level_applying_for,
            date_of_birth: formData.date_of_birth,
            contact_number: formData.contact_number,
            address: formData.address
            }
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Form submission failed");
      }

      setStatus("success");
      alert("Thanks for applying.Please prepare for your admission test.You will recieve further information via email.");
      setFormData(initialValues);
    } catch (err) {
      console.error(err);
      setStatus("error");
      alert(err.message || "Error submitting form");
    }
  };

  return (

    <form id='Admission' onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4 p-4">
      <h1 className='font-bold text-4xl text-center'>Apply for Admission</h1>
          <div className="space-y-1 mt-20">
            <label className="block text-sm font-medium text-gray-700">
              Name *
            </label>
            <input 
              type="text" 
              name="name"
              className="w-full p-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
  
              value={formData.name}
              onChange={(e) => handleChange(e)}
            />
            {formErrors.name && (
          <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
        )}
          </div>
      
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Email Address *
            </label>
            <input 
              type="email" 
              name="email_address"
              className="w-full p-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
  
              value={formData.email_address}
              onChange={(e) => handleChange(e)}
            />
            {formErrors.email_address && (
          <p className="text-red-500 text-xs mt-1">{formErrors.email_address}</p>
        )}
          </div>
      
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Grade Level Applying for *
            </label>
            <select 
              className="w-full p-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
  
              name="grade_level_applying_for"
              value={formData.grade_level_applying_for}
              onChange={(e) => handleChange(e)}
            >
              
                <option value="Grade 1">Grade 1</option>
                                <option value="Grade 2">Grade 2</option>
                <option value="Grade 3">Grade 3</option>
                <option value="Grade 4">Grade 4</option>
                <option value="Grade 5">Grade 5</option>
                <option value="Grade 6">Grade 6</option>
          <option value="Grade 7">Grade 7</option>
                <option value="Grade 8">Grade 8</option>
                                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10">Grade 10</option>


              
            </select>
            {formErrors.grade_level_applying_for && (
              <p className="text-red-500 text-xs mt-1">{formErrors.grade_level_applying_for}</p>
            )}
          </div>
      
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Date of Birth
            </label>
            <input 
              type="date" 
              name="date_of_birth"
              className="w-full p-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
  
              value={formData.date_of_birth}
              onChange={(e) => handleChange(e)}
            />
            {formErrors.date_of_birth && (
          <p className="text-red-500 text-xs mt-1">{formErrors.date_of_birth}</p>
        )}
          </div>
      
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Contact Number *
            </label>
            <input 
              type="number" 
              name="contact_number"
              className="w-full p-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
  
              value={formData.contact_number}
              onChange={(e) => handleChange(e)}
            />
            {formErrors.contact_number && (
          <p className="text-red-500 text-xs mt-1">{formErrors.contact_number}</p>
        )}
          </div>
      
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Address *
            </label>
            <textarea 
              name="address"
              value={formData.address}

              className="w-full p-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
  
              onChange={(e) => handleChange(e)}
            ></textarea>
            {formErrors.address && (
          <p className="text-red-500 text-xs mt-1">{formErrors.address}</p>
        )}
          </div>
      <button 
        type="submit" 
        className="w-full px-6 py-3 bg-amber-300 text-black rounded-lg hover:bg-amber-100 transition-colors disabled:opacity-50"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}