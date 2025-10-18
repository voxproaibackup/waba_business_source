// import React, { useState } from 'react';

// interface FormField {
//   name: string;
//   label: string;
//   type: 'text' | 'email' | 'number' | 'select' | 'date' | 'textarea';
//   required?: boolean;
//   options?: string[];
//   placeholder?: string;
// }

// interface FormBlock {
//   key: string;
//   title: string;
//   icon: string;
//   fields: FormField[];
// }

// const DynamicMultiStepForm: React.FC = () => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
//   const [formData, setFormData] = useState<Record<string, any>>({});
//   const [fieldValues, setFieldValues] = useState<Record<string, any>>({});
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   // Dynamic form configuration
//   const formBlocks: FormBlock[] = [
//     {
//       field1: [
//         { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'Enter your first name' },
//         { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Enter your last name' },
//         { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Enter your email' },
//         { name: 'phone', label: 'Phone Number', type: 'text', required: true, placeholder: 'Enter your phone number' },
//         { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
//         { name: 'gender', label: 'Gender', type: 'select', required: true, options: ['Male', 'Female', 'Other'] }
//       ]
//     },
//     {
//       fields: [
//         { name: 'degree', label: 'Highest Degree', type: 'select', required: true, options: ['High School', 'Bachelor\'s', 'Master\'s', 'PhD'] },
//         { name: 'university', label: 'University/College', type: 'text', required: true, placeholder: 'Enter your university name' },
//         { name: 'graduationYear', label: 'Graduation Year', type: 'number', required: true },
//         { name: 'gpa', label: 'GPA/Percentage', type: 'number', placeholder: 'Enter your GPA or percentage' },
//         { name: 'specialization', label: 'Specialization', type: 'text', placeholder: 'Enter your specialization' }
//       ]
//     },
//     {
//       key: 'professional',
//       title: 'Professional Details',
//       icon: '🏢',
//       fields: [
//         { name: 'currentJob', label: 'Current Job Title', type: 'text', required: true, placeholder: 'Enter your current job title' },
//         { name: 'company', label: 'Company Name', type: 'text', required: true, placeholder: 'Enter your company name' },
//         { name: 'experience', label: 'Years of Experience', type: 'number', required: true },
//         { name: 'salary', label: 'Current Salary', type: 'number', placeholder: 'Enter your current salary' },
//         { name: 'skills', label: 'Key Skills', type: 'textarea', placeholder: 'List your key skills' }
//       ]
//     }
//   ];

//   const showMessage = (text: string, type: 'success' | 'error' = 'success') => {
//     // Simple message implementation
//     const messageEl = document.createElement('div');
//     messageEl.className = `fixed top-4 right-4 px-4 py-2 rounded-lg shadow-lg z-50 ${
//       type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
//     }`;
//     messageEl.textContent = text;
//     document.body.appendChild(messageEl);

//     setTimeout(() => {
//       document.body.removeChild(messageEl);
//     }, 3000);
//   };

//   const validateCurrentStep = () => {
//     const currentBlock = formBlocks[currentStep];
//     const newErrors: Record<string, string> = {};
//     let isValid = true;

//     currentBlock.fields.forEach(field => {
//       const value = fieldValues[field.name];

//       if (field.required && (!value || value === '')) {
//         newErrors[field.name] = `${field.label} is required`;
//         isValid = false;
//       } else if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
//         newErrors[field.name] = 'Please enter a valid email';
//         isValid = false;
//       }
//     });

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleFieldChange = (fieldName: string, value: any) => {
//     setFieldValues(prev => ({ ...prev, [fieldName]: value }));

//     // Clear error when user starts typing
//     if (errors[fieldName]) {
//       setErrors(prev => ({ ...prev, [fieldName]: '' }));
//     }
//   };

//   const handleNext = () => {
//     const isValid = validateCurrentStep();
//     if (isValid) {
//       const currentValues = { ...fieldValues };
//       setFormData(prev => ({ ...prev, ...currentValues }));
//       setCompletedSteps(prev => new Set([...prev, currentStep]));
//       setCurrentStep(prev => prev + 1);
//     } else {
//       showMessage('Please fill in all required fields correctly', 'error');
//     }
//   };

//   const handlePrevious = () => {
//     setCurrentStep(prev => prev - 1);
//   };

//   const handleStepClick = (step: number) => {
//     if (completedSteps.has(step) || step === 0) {
//       setCurrentStep(step);
//     }
//   };

//   const handleFinish = () => {
//     const finalData = { ...formData, ...fieldValues };
//     console.log('Form submitted with data:', finalData);
//     showMessage('Form submitted successfully!', 'success');

//     // Reset form
//     setCurrentStep(0);
//     setCompletedSteps(new Set());
//     setFormData({});
//     setFieldValues({});
//     setErrors({});
//   };

//   const renderField = (field: FormField) => {
//     const value = fieldValues[field.name] || '';
//     const hasError = !!errors[field.name];

//     const baseClasses = `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
//       hasError ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
//     }`;

//     switch (field.type) {
//       case 'email':
//         return (
//           <input
//             type="email"
//             value={value}
//             onChange={(e) => handleFieldChange(field.name, e.target.value)}
//             placeholder={field.placeholder}
//             className={baseClasses}
//           />
//         );
//       case 'number':
//         return (
//           <input
//             type="number"
//             value={value}
//             onChange={(e) => handleFieldChange(field.name, e.target.value)}
//             placeholder={field.placeholder}
//             className={baseClasses}
//           />
//         );
//       case 'select':
//         return (
//           <select
//             value={value}
//             onChange={(e) => handleFieldChange(field.name, e.target.value)}
//             className={baseClasses}
//           >
//             <option value="">Select {field.label}</option>
//             {field.options?.map(option => (
//               <option key={option} value={option}>{option}</option>
//             ))}
//           </select>
//         );
//       case 'date':
//         return (
//           <input
//             type="date"
//             value={value}
//             onChange={(e) => handleFieldChange(field.name, e.target.value)}
//             className={baseClasses}
//           />
//         );
//       case 'textarea':
//         return (
//           <textarea
//             value={value}
//             onChange={(e) => handleFieldChange(field.name, e.target.value)}
//             placeholder={field.placeholder}
//             rows={4}
//             className={baseClasses}
//           />
//         );
//       default:
//         return (
//           <input
//             type="text"
//             value={value}
//             onChange={(e) => handleFieldChange(field.name, e.target.value)}
//             placeholder={field.placeholder}
//             className={baseClasses}
//           />
//         );
//     }
//   };

//   const currentBlock = formBlocks[currentStep];
//   const isLastStep = currentStep === formBlocks.length - 1;

//   return (
//     <div className="max-w-5xl mx-auto p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
//       <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
//         {/* Header */}
//         <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">
//           <h1 className="text-3xl font-bold text-center mb-2">
//             Multi-Step Application Form
//           </h1>
//           <p className="text-blue-100 text-center text-lg">
//             Complete all sections to submit your application
//           </p>
//         </div>

//         {/* Progress Steps */}
//         <div className="p-8 bg-gray-50 border-b">
//           <div className="flex items-center justify-between max-w-4xl mx-auto">
//             {formBlocks.map((block, index) => (
//               <div
//                 key={block.key}
//                 className={`flex items-center cursor-pointer transition-all duration-300 ${
//                   completedSteps.has(index) || index === 0
//                     ? 'opacity-100'
//                     : 'opacity-50 cursor-not-allowed'
//                 }`}
//                 onClick={() => handleStepClick(index)}
//               >
//                 <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
//                   completedSteps.has(index)
//                     ? 'bg-green-500 border-green-500 text-white'
//                     : currentStep === index
//                       ? 'bg-blue-500 border-blue-500 text-white'
//                       : 'bg-white border-gray-300 text-gray-400'
//                 }`}>
//                   {completedSteps.has(index) ? '✓' : block.icon}
//                 </div>
//                 <div className="ml-3 hidden sm:block">
//                   <div className={`font-medium ${
//                     completedSteps.has(index) || currentStep === index
//                       ? 'text-gray-800'
//                       : 'text-gray-400'
//                   }`}>
//                     {block.title}
//                   </div>
//                 </div>
//                 {index < formBlocks.length - 1 && (
//                   <div className={`hidden md:block w-16 h-0.5 ml-4 ${
//                     completedSteps.has(index) ? 'bg-green-500' : 'bg-gray-300'
//                   }`} />
//                 )}
//               </div>
//             ))}

//             {/* Final Step */}
//             <div
//               className={`flex items-center cursor-pointer transition-all duration-300 ${
//                 completedSteps.size === formBlocks.length
//                   ? 'opacity-100'
//                   : 'opacity-50 cursor-not-allowed'
//               }`}
//               onClick={() => completedSteps.size === formBlocks.length && setCurrentStep(formBlocks.length)}
//             >
//               <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
//                 currentStep === formBlocks.length
//                   ? 'bg-blue-500 border-blue-500 text-white'
//                   : 'bg-white border-gray-300 text-gray-400'
//               }`}>
//                 ✓
//               </div>
//               <div className="ml-3 hidden sm:block">
//                 <div className={`font-medium ${
//                   currentStep === formBlocks.length ? 'text-gray-800' : 'text-gray-400'
//                 }`}>
//                   Review & Submit
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Form Content */}
//         <div className="p-8">
//           {currentStep < formBlocks.length ? (
//             <>
//               <div className="mb-8">
//                 <div className="flex items-center gap-3 mb-4">
//                   <span className="text-3xl">{currentBlock.icon}</span>
//                   <h2 className="text-2xl font-semibold text-gray-800">
//                     {currentBlock.title}
//                   </h2>
//                 </div>
//                 <div className="h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//                 {currentBlock.fields.map((field) => (
//                   <div
//                     key={field.name}
//                     className={field.type === 'textarea' ? 'md:col-span-2' : ''}
//                   >
//                     <label className="block text-gray-700 font-medium mb-2">
//                       {field.label}
//                       {field.required && <span className="text-red-500 ml-1">*</span>}
//                     </label>
//                     {renderField(field)}
//                     {errors[field.name] && (
//                       <div className="text-red-500 text-sm mt-1 flex items-center gap-1">
//                         <span>⚠️</span>
//                         {errors[field.name]}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>

//               <div className="flex justify-between items-center pt-6 border-t border-gray-200">
//                 <button
//                   onClick={handlePrevious}
//                   disabled={currentStep === 0}
//                   className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
//                     currentStep === 0
//                       ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
//                       : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                   }`}
//                 >
//                   ← Previous
//                 </button>

//                 <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
//                   Step {currentStep + 1} of {formBlocks.length}
//                 </div>

//                 <button
//                   onClick={handleNext}
//                   className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
//                 >
//                   {isLastStep ? 'Review →' : 'Next →'}
//                 </button>
//               </div>
//             </>
//           ) : (
//             // Review and Submit Step
//             <div>
//               <div className="mb-8">
//                 <div className="flex items-center gap-3 mb-4">
//                   <span className="text-3xl">✅</span>
//                   <h2 className="text-2xl font-semibold text-gray-800">
//                     Review & Submit
//                   </h2>
//                 </div>
//                 <div className="h-0.5 bg-gradient-to-r from-green-500 to-transparent"></div>
//               </div>

//               <div className="space-y-6 mb-8">
//                 {formBlocks.map((block) => (
//                   <div key={block.key} className="bg-gray-50 rounded-xl p-6 border-l-4 border-blue-500">
//                     <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
//                       <span className="text-xl">{block.icon}</span>
//                       {block.title}
//                     </h3>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       {block.fields.map((field) => {
//                         const value = formData[field.name] || fieldValues[field.name];
//                         return (
//                           <div key={field.name} className="bg-white p-3 rounded-lg">
//                             <div className="text-sm font-medium text-gray-600 mb-1">
//                               {field.label}:
//                             </div>
//                             <div className="text-gray-800">
//                               {value || <span className="text-gray-400 italic">Not provided</span>}
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="flex justify-between items-center pt-6 border-t border-gray-200">
//                 <button
//                   onClick={handlePrevious}
//                   className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-all duration-200"
//                 >
//                   ← Previous
//                 </button>

//                 <button
//                   onClick={handleFinish}
//                   className="px-8 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all duration-200 shadow-lg"
//                 >
//                   🚀 Submit Application
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DynamicMultiStepForm;
