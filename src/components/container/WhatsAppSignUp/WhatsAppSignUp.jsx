// import React, { useState, useEffect } from "react";
// import {
//   CheckCircle,
//   Shield,
//   Zap,
//   Users,
//   MessageCircle,
//   Phone,
//   Mail,
//   Eye,
//   EyeOff,
//   ChevronRight,
//   Star,
//   Globe,
//   Lock,
// } from "lucide-react";

// const WhatsAppEmbeddedSignup = () => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     businessName: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//     country: "",
//     businessType: "",
//     acceptTerms: false,
//   });
//   const [errors, setErrors] = useState({});
//   const [isAnimating, setIsAnimating] = useState(false);

//   const features = [
//     {
//       icon: <MessageCircle className="w-6 h-6" />,
//       title: "Instant Messaging",
//       description: "Send messages instantly to customers worldwide",
//     },
//     {
//       icon: <Shield className="w-6 h-6" />,
//       title: "End-to-End Encryption",
//       description:
//         "Your conversations are protected with military-grade security",
//     },
//     {
//       icon: <Zap className="w-6 h-6" />,
//       title: "Business API",
//       description: "Integrate WhatsApp with your existing business systems",
//     },
//     {
//       icon: <Users className="w-6 h-6" />,
//       title: "Multi-Agent Support",
//       description: "Manage customer conversations with your team",
//     },
//   ];

//   const businessTypes = [
//     "E-commerce",
//     "Healthcare",
//     "Education",
//     "Real Estate",
//     "Food & Beverage",
//     "Travel & Tourism",
//     "Financial Services",
//     "Technology",
//     "Retail",
//     "Other",
//   ];

//   const countries = [
//     "United States",
//     "United Kingdom",
//     "Canada",
//     "Australia",
//     "Germany",
//     "France",
//     "India",
//     "Singapore",
//     "UAE",
//     "Brazil",
//   ];

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));

//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: "" }));
//     }
//   };

//   const validateStep = (step) => {
//     const newErrors = {};

//     if (step === 1) {
//       if (!formData.businessName.trim())
//         newErrors.businessName = "Business name is required";
//       if (!formData.email.trim()) newErrors.email = "Email is required";
//       else if (!/\S+@\S+\.\S+/.test(formData.email))
//         newErrors.email = "Invalid email format";
//       if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
//     } else if (step === 2) {
//       if (!formData.password) newErrors.password = "Password is required";
//       else if (formData.password.length < 8)
//         newErrors.password = "Password must be at least 8 characters";
//       if (formData.password !== formData.confirmPassword)
//         newErrors.confirmPassword = "Passwords do not match";
//       if (!formData.country) newErrors.country = "Country is required";
//       if (!formData.businessType)
//         newErrors.businessType = "Business type is required";
//     } else if (step === 3) {
//       if (!formData.acceptTerms)
//         newErrors.acceptTerms = "You must accept the terms and conditions";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleNextStep = () => {
//     if (validateStep(currentStep)) {
//       setIsAnimating(true);
//       setTimeout(() => {
//         setCurrentStep((prev) => prev + 1);
//         setIsAnimating(false);
//       }, 300);
//     }
//   };

//   const handlePrevStep = () => {
//     setIsAnimating(true);
//     setTimeout(() => {
//       setCurrentStep((prev) => prev - 1);
//       setIsAnimating(false);
//     }, 300);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (validateStep(3)) {
//       setIsLoading(true);
//       // Simulate API call
//       setTimeout(() => {
//         setIsLoading(false);
//         setCurrentStep(4);
//       }, 2000);
//     }
//   };

//   const renderStep1 = () => (
//     <div
//       className={`space-y-6 ${
//         isAnimating
//           ? "opacity-0 transform translate-x-4"
//           : "opacity-100 transform translate-x-0"
//       } transition-all duration-300`}
//     >
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <MessageCircle className="w-10 h-10 text-white" />
//         </div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-2">
//           Let's Get Started
//         </h2>
//         <p className="text-gray-600">Tell us about your business</p>
//       </div>

//       <div className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Business Name *
//           </label>
//           <input
//             type="text"
//             name="businessName"
//             value={formData.businessName}
//             onChange={handleInputChange}
//             className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
//               errors.businessName ? "border-red-500" : "border-gray-300"
//             }`}
//             placeholder="Enter your business name"
//           />
//           {errors.businessName && (
//             <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
//           )}
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Email Address *
//           </label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleInputChange}
//             className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
//               errors.email ? "border-red-500" : "border-gray-300"
//             }`}
//             placeholder="Enter your email address"
//           />
//           {errors.email && (
//             <p className="text-red-500 text-sm mt-1">{errors.email}</p>
//           )}
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Phone Number *
//           </label>
//           <input
//             type="tel"
//             name="phone"
//             value={formData.phone}
//             onChange={handleInputChange}
//             className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
//               errors.phone ? "border-red-500" : "border-gray-300"
//             }`}
//             placeholder="Enter your phone number"
//           />
//           {errors.phone && (
//             <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep2 = () => (
//     <div
//       className={`space-y-6 ${
//         isAnimating
//           ? "opacity-0 transform translate-x-4"
//           : "opacity-100 transform translate-x-0"
//       } transition-all duration-300`}
//     >
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <Lock className="w-10 h-10 text-white" />
//         </div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-2">
//           Security & Details
//         </h2>
//         <p className="text-gray-600">Set up your account security</p>
//       </div>

//       <div className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Password *
//           </label>
//           <div className="relative">
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               value={formData.password}
//               onChange={handleInputChange}
//               className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all pr-12 ${
//                 errors.password ? "border-red-500" : "border-gray-300"
//               }`}
//               placeholder="Enter your password"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
//             >
//               {showPassword ? (
//                 <EyeOff className="w-5 h-5" />
//               ) : (
//                 <Eye className="w-5 h-5" />
//               )}
//             </button>
//           </div>
//           {errors.password && (
//             <p className="text-red-500 text-sm mt-1">{errors.password}</p>
//           )}
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Confirm Password *
//           </label>
//           <input
//             type="password"
//             name="confirmPassword"
//             value={formData.confirmPassword}
//             onChange={handleInputChange}
//             className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
//               errors.confirmPassword ? "border-red-500" : "border-gray-300"
//             }`}
//             placeholder="Confirm your password"
//           />
//           {errors.confirmPassword && (
//             <p className="text-red-500 text-sm mt-1">
//               {errors.confirmPassword}
//             </p>
//           )}
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Country *
//           </label>
//           <select
//             name="country"
//             value={formData.country}
//             onChange={handleInputChange}
//             className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
//               errors.country ? "border-red-500" : "border-gray-300"
//             }`}
//           >
//             <option value="">Select your country</option>
//             {countries.map((country) => (
//               <option key={country} value={country}>
//                 {country}
//               </option>
//             ))}
//           </select>
//           {errors.country && (
//             <p className="text-red-500 text-sm mt-1">{errors.country}</p>
//           )}
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Business Type *
//           </label>
//           <select
//             name="businessType"
//             value={formData.businessType}
//             onChange={handleInputChange}
//             className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
//               errors.businessType ? "border-red-500" : "border-gray-300"
//             }`}
//           >
//             <option value="">Select your business type</option>
//             {businessTypes.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>
//           {errors.businessType && (
//             <p className="text-red-500 text-sm mt-1">{errors.businessType}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep3 = () => (
//     <div
//       className={`space-y-6 ${
//         isAnimating
//           ? "opacity-0 transform translate-x-4"
//           : "opacity-100 transform translate-x-0"
//       } transition-all duration-300`}
//     >
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <CheckCircle className="w-10 h-10 text-white" />
//         </div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-2">Almost Done!</h2>
//         <p className="text-gray-600">Review and accept terms</p>
//       </div>

//       <div className="bg-gray-50 p-6 rounded-lg">
//         <h3 className="text-lg font-semibold text-gray-800 mb-4">
//           Account Summary
//         </h3>
//         <div className="space-y-3">
//           <div className="flex justify-between">
//             <span className="text-gray-600">Business Name:</span>
//             <span className="font-medium">{formData.businessName}</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-600">Email:</span>
//             <span className="font-medium">{formData.email}</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-600">Phone:</span>
//             <span className="font-medium">{formData.phone}</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-600">Country:</span>
//             <span className="font-medium">{formData.country}</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-600">Business Type:</span>
//             <span className="font-medium">{formData.businessType}</span>
//           </div>
//         </div>
//       </div>

//       <div className="space-y-4">
//         <div className="flex items-start space-x-3">
//           <input
//             type="checkbox"
//             name="acceptTerms"
//             checked={formData.acceptTerms}
//             onChange={handleInputChange}
//             className="mt-1 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//           />
//           <div>
//             <label className="text-sm text-gray-700">
//               I agree to the{" "}
//               <a
//                 href="#"
//                 className="text-green-600 hover:text-green-700 font-medium"
//               >
//                 Terms of Service
//               </a>{" "}
//               and{" "}
//               <a
//                 href="#"
//                 className="text-green-600 hover:text-green-700 font-medium"
//               >
//                 Privacy Policy
//               </a>
//             </label>
//             {errors.acceptTerms && (
//               <p className="text-red-500 text-sm mt-1">{errors.acceptTerms}</p>
//             )}
//           </div>
//         </div>

//         <div className="bg-green-50 p-4 rounded-lg">
//           <div className="flex items-center space-x-2 text-green-800">
//             <Shield className="w-5 h-5" />
//             <span className="text-sm font-medium">Your data is protected</span>
//           </div>
//           <p className="text-sm text-green-700 mt-1">
//             We use industry-standard encryption to protect your information and
//             never share it with third parties.
//           </p>
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep4 = () => (
//     <div className="text-center space-y-6">
//       <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
//         <CheckCircle className="w-12 h-12 text-white" />
//       </div>
//       <h2 className="text-3xl font-bold text-gray-800">
//         Welcome to WhatsApp Business!
//       </h2>
//       <p className="text-gray-600 text-lg">
//         Your account has been successfully created. You can now start connecting
//         with your customers.
//       </p>
//       <div className="bg-green-50 p-6 rounded-lg">
//         <h3 className="text-lg font-semibold text-green-800 mb-3">
//           What's Next?
//         </h3>
//         <ul className="text-left space-y-2 text-green-700">
//           <li className="flex items-center space-x-2">
//             <CheckCircle className="w-4 h-4" />
//             <span>Verify your phone number</span>
//           </li>
//           <li className="flex items-center space-x-2">
//             <CheckCircle className="w-4 h-4" />
//             <span>Set up your business profile</span>
//           </li>
//           <li className="flex items-center space-x-2">
//             <CheckCircle className="w-4 h-4" />
//             <span>Start messaging customers</span>
//           </li>
//         </ul>
//       </div>
//       <button className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors">
//         Get Started
//       </button>
//     </div>
//   );

//   const renderStepIndicator = () => (
//     <div className="flex items-center justify-center space-x-4 mb-8">
//       {[1, 2, 3].map((step) => (
//         <div key={step} className="flex items-center">
//           <div
//             className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
//               step <= currentStep
//                 ? "bg-green-600 text-white"
//                 : "bg-gray-200 text-gray-500"
//             }`}
//           >
//             {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
//           </div>
//           {step < 3 && (
//             <div
//               className={`w-12 h-0.5 transition-all ${
//                 step < currentStep ? "bg-green-600" : "bg-gray-200"
//               }`}
//             />
//           )}
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <div className=" bg-gradient-to-br from-green-50 via-white to-blue-50">
//       <div className="mx-auto px-4 py-5">
//         <div className="grid lg:grid-cols-2 gap-8 items-center">
//           {/* Left Side - Features */}
//           <div className="space-y-8">
//             <div className="text-center lg:text-left">
//               <div className="flex items-center justify-center lg:justify-start space-x-3 mb-4">
//                 <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
//                   <MessageCircle className="w-6 h-6 text-white" />
//                 </div>
//                 <h1 className="text-3xl font-bold text-gray-800">
//                   WhatsApp Business
//                 </h1>
//               </div>
//               <p className="text-xl text-gray-600 mb-6">
//                 Connect with your customers on the world's most popular
//                 messaging platform
//               </p>
//               <div className="flex items-center justify-center lg:justify-start space-x-4 text-sm text-gray-500">
//                 <div className="flex items-center space-x-1">
//                   <Star className="w-4 h-4 text-yellow-500" />
//                   <span>2+ billion users</span>
//                 </div>
//                 <div className="flex items-center space-x-1">
//                   <Globe className="w-4 h-4 text-blue-500" />
//                   <span>180+ countries</span>
//                 </div>
//               </div>
//             </div>

//             <div className="grid sm:grid-cols-2 gap-6">
//               {features.map((feature, index) => (
//                 <div
//                   key={index}
//                   className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
//                 >
//                   <div className="text-green-600 mb-3">{feature.icon}</div>
//                   <h3 className="text-lg font-semibold text-gray-800 mb-2">
//                     {feature.title}
//                   </h3>
//                   <p className="text-gray-600 text-sm">{feature.description}</p>
//                 </div>
//               ))}
//             </div>

//             <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 rounded-xl text-white">
//               <h3 className="text-lg font-semibold mb-2">
//                 Ready to get started?
//               </h3>
//               <p className="text-green-100 mb-4">
//                 Join millions of businesses already using WhatsApp to grow their
//                 customer relationships.
//               </p>
//               <div className="flex items-center space-x-2">
//                 <div className="flex -space-x-2">
//                   {[...Array(3)].map((_, i) => (
//                     <div
//                       key={i}
//                       className="w-8 h-8 bg-white rounded-full border-2 border-green-600"
//                     ></div>
//                   ))}
//                 </div>
//                 <span className="text-sm">Trusted by 50M+ businesses</span>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Signup Form */}
//           <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
//             {currentStep <= 3 && renderStepIndicator()}

//             <div>
//               {currentStep === 1 && renderStep1()}
//               {currentStep === 2 && renderStep2()}
//               {currentStep === 3 && renderStep3()}
//               {currentStep === 4 && renderStep4()}

//               {currentStep <= 3 && (
//                 <div className="flex space-x-4 mt-8">
//                   {currentStep > 1 && (
//                     <button
//                       type="button"
//                       onClick={handlePrevStep}
//                       className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors"
//                     >
//                       Previous
//                     </button>
//                   )}
//                   <button
//                     type="button"
//                     onClick={currentStep === 3 ? handleSubmit : handleNextStep}
//                     disabled={isLoading}
//                     className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
//                   >
//                     {isLoading ? (
//                       <>
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                         <span>Creating Account...</span>
//                       </>
//                     ) : (
//                       <>
//                         <span>
//                           {currentStep === 3 ? "Create Account" : "Continue"}
//                         </span>
//                         <ChevronRight className="w-4 h-4" />
//                       </>
//                     )}
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhatsAppEmbeddedSignup;
import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  Checkbox,
  Steps,
  Card,
  Spin,
  Space,
  Typography,
  Divider,
  Avatar,
} from "antd";
import {
  LockOutlined,
  MessageOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  RightOutlined,
  StarOutlined,
  GlobalOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import {
  CheckCircle,
  Shield,
  Zap,
  Users,
  MessageCircle,
  Phone,
  Mail,
  Eye,
  EyeOff,
  ChevronRight,
  Star,
  Globe,
  Lock,
} from "lucide-react";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;
const { Step } = Steps;

const WhatsAppEmbeddedSignup = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form] = Form.useForm();

  const features = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Instant Messaging",
      description: "Send messages instantly to customers worldwide",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "End-to-End Encryption",
      description:
        "Your conversations are protected with military-grade security",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Business API",
      description: "Integrate WhatsApp with your existing business systems",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Multi-Agent Support",
      description: "Manage customer conversations with your team",
    },
  ];

  const businessTypes = [
    "E-commerce",
    "Healthcare",
    "Education",
    "Real Estate",
    "Food & Beverage",
    "Travel & Tourism",
    "Financial Services",
    "Technology",
    "Retail",
    "Other",
  ];
  const countries = [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "India",
    "Singapore",
    "UAE",
    "Brazil",
  ];

  const handleNextStep = async () => {
    try {
      const values = await form.validateFields();
      setCurrentStep((prev) => prev + 1);
    } catch (error) {
      console.log("Validation failed:", error);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setCurrentStep(3);
      }, 2000);
    } catch (error) {
      console.log("Validation failed:", error);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-10 h-20 text-white" />
        </div>
        <Title level={2} className="mb-2 text-gray-800">
          Let's Get Started
        </Title>
        <Paragraph className="text-gray-600">
          Tell us about your business
        </Paragraph>
      </div>
      <Form form={form} layout="vertical">
        <Form.Item
          label="Business Name"
          name="businessName"
          rules={[{ required: true, message: "Business name is required" }]}
        >
          <Input
            placeholder="Enter your business name"
            className="rounded-lg px-4 py-3"
          />
        </Form.Item>
        <Form.Item
          label="Email Address"
          name="email"
          rules={[
            { required: true, message: "Email is required" },
            { type: "email", message: "Invalid email format" },
          ]}
        >
          <Input
            placeholder="Enter your email address"
            className="rounded-lg px-4 py-3"
          />
        </Form.Item>
        <Form.Item
          label="Phone Number"
          name="phone"
          rules={[{ required: true, message: "Phone number is required" }]}
        >
          <Input
            placeholder="Enter your phone number"
            className="rounded-lg px-4 py-3"
          />
        </Form.Item>
      </Form>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="w-10 h-10 text-white" />
        </div>
        <Title level={2} className="mb-2 text-gray-800">
          Security & Details
        </Title>
        <Paragraph className="text-gray-600">
          Set up your account security
        </Paragraph>
      </div>
      <Form form={form} layout="vertical">
        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Password is required" },
            { min: 8, message: "Password must be at least 8 characters" },
          ]}
        >
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="rounded-lg px-4 py-3"
            suffix={
              <Button
                type="text"
                icon={showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                onClick={() => setShowPassword(!showPassword)}
              />
            }
          />
        </Form.Item>
        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          rules={[
            { required: true, message: "Please confirm your password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Passwords do not match"));
              },
            }),
          ]}
        >
          <Input
            type="password"
            placeholder="Confirm your password"
            className="rounded-lg px-4 py-3"
          />
        </Form.Item>
        <Form.Item
          label="Country"
          name="country"
          rules={[{ required: true, message: "Country is required" }]}
        >
          <Select placeholder="Select your country" className="rounded-lg">
            {countries.map((country) => (
              <Option key={country} value={country}>
                {country}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          label="Business Type"
          name="businessType"
          rules={[{ required: true, message: "Business type is required" }]}
        >
          <Select
            placeholder="Select your business type"
            className="rounded-lg"
          >
            {businessTypes.map((type) => (
              <Option key={type} value={type}>
                {type}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        <Title level={2} className="mb-2 text-gray-800">
          Almost Done!
        </Title>
        <Paragraph className="text-gray-600">Review and accept terms</Paragraph>
      </div>
      <Card className="bg-gray-50">
        <Title level={4} className="mb-4 text-gray-800">
          Account Summary
        </Title>
        <div className="space-y-3">
          <div className="flex justify-between">
            <Text className="text-gray-600">Business Name:</Text>
            <Text strong>{form.getFieldValue("businessName")}</Text>
          </div>
          <div className="flex justify-between">
            <Text className="text-gray-600">Email:</Text>
            <Text strong>{form.getFieldValue("email")}</Text>
          </div>
          <div className="flex justify-between">
            <Text className="text-gray-600">Phone:</Text>
            <Text strong>{form.getFieldValue("phone")}</Text>
          </div>
          <div className="flex justify-between">
            <Text className="text-gray-600">Country:</Text>
            <Text strong>{form.getFieldValue("country")}</Text>
          </div>
          <div className="flex justify-between">
            <Text className="text-gray-600">Business Type:</Text>
            <Text strong>{form.getFieldValue("businessType")}</Text>
          </div>
        </div>
      </Card>
      <Form form={form} layout="vertical">
        <Form.Item
          name="acceptTerms"
          valuePropName="checked"
          rules={[
            {
              required: true,
              message: "You must accept the terms and conditions",
            },
          ]}
        >
          <Checkbox>
            I agree to the{" "}
            <a
              href="#"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="#"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Privacy Policy
            </a>
          </Checkbox>
        </Form.Item>
      </Form>
      <Card className="bg-green-50">
        <Space>
          <TeamOutlined className="text-green-800" />
          <Text strong className="text-green-800">
            Your data is protected
          </Text>
        </Space>
        <Paragraph className="text-sm text-green-700 mt-1">
          We use industry-standard encryption to protect your information and
          never share it with third parties.
        </Paragraph>
      </Card>
    </div>
  );

  const renderStep4 = () => (
    <div className="text-center space-y-6">
      <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-12 h-12 text-white" />
      </div>
      <Title level={2} className="text-gray-800">
        Welcome to WhatsApp Business!
      </Title>
      <Paragraph className="text-gray-600 text-lg">
        Your account has been successfully created. You can now start connecting
        with your customers.
      </Paragraph>
      <Card className="bg-green-50">
        <Title level={4} className="text-green-800 mb-3">
          What's Next?
        </Title>
        <div className="text-left space-y-2 text-green-700">
          <div className="flex items-center space-x-2">
            <CheckCircleOutlined className="w-4 h-4" />
            <Text>Verify your phone number</Text>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircleOutlined className="w-4 h-4" />
            <Text>Set up your business profile</Text>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircleOutlined className="w-4 h-4" />
            <Text>Start messaging customers</Text>
          </div>
        </div>
      </Card>
      <Button
        type="primary"
        size="large"
        className="w-full bg-green-600 hover:bg-green-700"
      >
        Get Started
      </Button>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="mx-auto px-4 py-5">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <Space align="center" size="middle" className="mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <MessageOutlined className="w-6 h-6 text-white" />
                </div>
                <Title level={2} className="text-gray-800">
                  WhatsApp Business
                </Title>
              </Space>
              <Paragraph className="text-xl text-gray-600 mb-6">
                Connect with your customers on the world's most popular
                messaging platform
              </Paragraph>
              {/* <Space size="large" className="text-sm text-gray-500">
                <Space size="small">
                  <StarOutlined className="text-yellow-500" />
                  <Text>2+ billion users</Text>
                </Space>
                <Space size="small">
                  <GlobalOutlined className="text-blue-500" />
                  <Text>180+ countries</Text>
                </Space>
              </Space> */}
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="text-green-600 mb-3">{feature.icon}</div>
                  <Title level={4} className="text-gray-800 mb-2">
                    {feature.title}
                  </Title>
                  <Paragraph className="text-gray-600 text-sm">
                    {feature.description}
                  </Paragraph>
                </Card>
              ))}
            </div>
            <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
              <Title level={4} className="mb-2 text-white">
                Ready to get started?
              </Title>
              <Paragraph className="text-green-100 mb-4">
                Join millions of businesses already using WhatsApp to grow their
                customer relationships.
              </Paragraph>
              <Space>
                <Avatar.Group maxCount={3}>
                  {[...Array(3)].map((_, i) => (
                    <Avatar
                      i
                      volumi
                      className="bg-white border-2 border-green-600"
                      src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                    />
                  ))}
                </Avatar.Group>
                <Text className="text-sm">Trusted by 50M+ businesses</Text>
              </Space>
            </Card>
          </div>
          <Card className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            {currentStep < 3 && (
              <Steps current={currentStep} className="mb-8">
                <Step title="Business Info" />
                <Step title="Security" />
                <Step title="Review" />
              </Steps>
            )}
            <div>
              {currentStep === 0 && renderStep1()}
              {currentStep === 1 && renderStep2()}
              {currentStep === 2 && renderStep3()}
              {currentStep === 3 && renderStep4()}
              {currentStep < 3 && (
                <div className="flex space-x-4 mt-8">
                  {currentStep > 0 && (
                    <Button
                      size="large"
                      className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200"
                      onClick={handlePrevStep}
                    >
                      Previous
                    </Button>
                  )}
                  <Button
                    type="primary"
                    size="large"
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={currentStep === 2 ? handleSubmit : handleNextStep}
                    loading={isLoading}
                  >
                    {isLoading
                      ? "Creating Account..."
                      : currentStep === 2
                      ? "Create Account"
                      : "Continue"}{" "}
                    {currentStep !== 2 && <RightOutlined />}
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppEmbeddedSignup;
