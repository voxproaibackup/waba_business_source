// import React, { useState, useEffect } from 'react';
// import PropTypes from 'prop-types';
// import Typography from '@mui/material/Typography';
// import Dialog from '@mui/material/Dialog';
// import DialogTitle from '@mui/material/DialogTitle';
// import DialogContent from '@mui/material/DialogContent';
// import Button from '@mui/material/Button';
// import { Grid, Divider, Stack, TextField, InputAdornment, Box, Link,IconButton } from '@mui/material';
// import EditNoteIcon from '@mui/icons-material/EditNote';
// import PasswordIcon from '@mui/icons-material/Password';
// import EmailIcon from '@mui/icons-material/Email';
// import { CustomTextField } from '../../../common/styles/GlobalStyles';
// import LockIcon from '@mui/icons-material/Lock';
// import SuccessSnac from '../../../common/SuccessSnac/SuccessSnac';
// import { startGetUpdateUserPassword } from '../../../../actions/user/user';
// import { useDispatch, useSelector } from 'react-redux';
// import { BeatLoader } from "react-spinners";
// import { startForgotPassword,startUpdatePassword,startVerifyPassword} from '../../../../actions/Userauth/signIn';
// import Visibility from '@mui/icons-material/Visibility';
// import VisibilityOff from '@mui/icons-material/VisibilityOff';
// export default function PasswordSettings(props) {
//     const dispatch = useDispatch()
//     const { onClose, open } = props;
//     const [settingsType, setSettingsType] = useState("update")
//     const [formErrors, setFormErrors] = useState({});
//     const [email_id, setEmail_id] = useState(localStorage.getItem("email_id"))
//     const [formData, setFormData] = useState({
//         currentPassword: '',
//         newPassword: '',
//         confirmPassword: ""
//     })
//     const [settings, setSettings] = useState({
//         forgot: true,
//         otp: false,
//         password: false
//     })
//     const [otp, setOtp] = useState(new Array(6).fill(""));
//     const [timer, setTimer] = useState(0);
//     const [isResendDisabled, setIsResendDisabled] = useState(false);
//     const [openSuccess, setOpenSuccess] = useState(false);
//     const [msg, setMsg] = useState("");
//     const [severity, setSeverity] = useState("success");
//     const [showPassword, setShowPassword] = useState({
//         currentPassword: false,
//         newPassword:false,
//         confirmPassword:false
//     });
//     const togglePasswordVisibility = (password) => {
//         setShowPassword((prevData) => ({
//             ...prevData,
//             [password]: !prevData[password],
//           }));
//     };
//     const updatePasswordLoading = useSelector((state) => {
//         return state.UsersSlice?.userUpdatePassword || false;
//     });
//     const forgotLoad = useSelector((state) => {
//         return state.AuthSlice.otpLoading
//     })
//     const verifyLoading = useSelector((state) => {
//         return state.AuthSlice.verifyLoading
//     })
//     const passwordLoading = useSelector((state) => {
//         return state.AuthSlice.passwordLoading
//     })
//     const handleChange = (event, index) => {
//         const value = event.target.value;
//         if (/^[0-9]?$/.test(value)) {
//             const newOtp = [...otp];
//             newOtp[index] = value;
//             setOtp(newOtp);
//             if (value && index < otp.length - 1) {
//                 document.getElementById(`otp-input-${index + 1}`).focus();
//             }
//         }
//     };
//     const handleBackspace = (event, index) => {
//         if (event.key === "Backspace" && !otp[index] && index > 0) {
//             document.getElementById(`otp-input-${index - 1}`).focus();
//         }
//     };
//     const handleSettings = (data) => {
//         {
//             data == "forgot" &&
//                 setSettings({
             
//                     forgot: true,
//                     otp: false,
//                     password: false
//                 })
//             setFormErrors({})
//         }
//         {
//             data == "otp" &&
//                 setSettings({
                 
//                     forgot: false,
//                     otp: true,
//                     password: false
//                 })
//             setFormErrors({})
//         }
//         {
//             data == "password" &&
//                 setSettings({
              
//                     forgot: false,
//                     otp: false,
//                     password: true
//                 })
//             setFormErrors({})
//         }

//     }
//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFormData((prevData) => ({
//             ...prevData,
//             [name]: value,
//         }));
//     };
//     const validateEmail = (email) => {
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         return emailRegex.test(email);
//     };
//     const handleUpdate = () => {
//         const errors = {};
//         if (!formData?.currentPassword || formData?.currentPassword.length === 0) {
//             errors.currentPassword = "Current Password Is Required.";
//         }
//         if (formData?.newPassword && formData?.newPassword.length === 0 || formData?.newPassword.length < 8 ||
//             !/[A-Z]/.test(formData?.newPassword) ||
//             !/[0-9]/.test(formData?.newPassword) ||
//             !/[!@#$%^&*(),.?":{}|<>]/.test(formData?.newPassword)) {
//             errors.newPassword = "Enter a valid password (at least 8 characters, including 1 uppercase letter, 1 number, and 1 special character).";
//         }
//         if (formData?.currentPassword.trim().length == 0) {
//             errors.confirmPassword = "Confirm Password Is Required.";
//         }
//         if (formData?.newPassword.trim().length == 0) {
//             errors.newPassword = "New Password Is Required.";
//         }
//         if (formData?.currentPassword && formData?.newPassword && formData?.currentPassword === formData?.newPassword) {
//             errors.confirmPassword = "The new password cannot be the same as the current password. Please choose a different password.";
//         }
//         if (formData?.newPassword !== formData?.confirmPassword) {
//             errors.confirmPassword = "Please ensure both passwords match before proceeding.";

//         }
//         if (Object.keys(errors).length > 0) {
//             setFormErrors(errors);
//             return;
//         }
//         const passwordData = { ...formData, id: localStorage.getItem("userId"), email: localStorage.getItem("email_id") };
//         console.log(passwordData, 'passss')
//         dispatch(startGetUpdateUserPassword(passwordData)).then((result) => {
//             if (result.meta.requestStatus === "fulfilled") {
//                 setFormData({
//                     currentPassword: '',
//                     newPassword: '',
//                     confirmPassword: ""
//                 })
//                 onClose()
//             }
//         });
//     }
//     const handleSettingsType = (data) => {
//         setFormErrors({})
//         setSettingsType(data)
//         handleSettings("forgot")
//     }
//     const handleSendOtp = (event) => {
//         event.preventDefault();
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(email_id)) {
//             return setFormErrors({ email_id: "Enter a valid email" })
//         }
//         dispatch(startForgotPassword({ email: email_id }))
//             .then((res) => {
//                 if (res.meta.requestStatus === "fulfilled") {
//                     setIsResendDisabled(true);
//                     setTimer(120);
//                     handleSettings("otp")
//                     setOtp(new Array(6).fill(""))
//                     setFormErrors({})
//                 } else {
//                     setFormErrors({ email_id: "Email Is Not Exist" })
//                 }
//             })
//     };
//     const handleVerify = (event) => {
//         event.preventDefault();
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(localStorage.getItem("email_id"))) {
//             return setFormErrors({ email_id: "Enter a valid email" })
//         }
//         const data = {
//             email: localStorage.getItem("email_id"),
//             otp: otp.join("")
//         }
//         console.log(data, 'data')
//         dispatch(startVerifyPassword(data))
//             .then((res) => {
//                 if (res.meta.requestStatus === "fulfilled") {
//                     handleSettings("password")
//                     setFormErrors({})
//                     setOtp(new Array(6).fill(""))
//                 } else {
//                     setFormErrors({ otp: "Invalid OTP" })
//                     setOtp(new Array(6).fill(""))
//                 }
//             })
//     };
//     const handleReset = (e) => {
//         e.preventDefault();
//         const errors = {};
//         if (formData?.newPassword.length === 0 || formData?.newPassword.length < 8 ||
//             !/[A-Z]/.test(formData?.newPassword) ||
//             !/[0-9]/.test(formData?.newPassword) ||
//             !/[!@#$%^&*(),.?":{}|<>]/.test(formData?.newPassword)) {
//             errors.newPassword = "Enter a valid password (at least 8 characters, including 1 uppercase letter, 1 number, and 1 special character).";
//         }
//         if (formData?.newPassword !== formData?.confirmPassword) {
//             errors.confirmPassword = "Please ensure both passwords match before proceeding.";

//         }
//         if (Object.keys(errors).length > 0) {
//             setFormErrors(errors);
//             return;
//         }
//         const data = {
//             email: localStorage.getItem("email_id"),
//             newPass: formData?.newPassword
//         };
//         dispatch(startUpdatePassword(data))
//             .then((res) => {
//                 if (res.meta.requestStatus === "fulfilled") {
//                     setMsg("Updated Successfully!");
//                     setSeverity("success");
//                     setOpenSuccess(true);
//                     setFormErrors({})
//                     handleSettings("forgot")
//                     onClose()
//                 }
//             })
//     };
//     useEffect(() => {
//         let interval;
//         if (isResendDisabled && timer > 0) {
//             interval = setInterval(() => {
//                 setTimer((prevTimer) => prevTimer - 1);
//             }, 1000);
//         } else if (timer === 0) {
//             setIsResendDisabled(false);
//         }
//         return () => clearInterval(interval);
//     }, [isResendDisabled, timer]);
//     return (
//         <>
//             <Dialog onClose={onClose} open={open} fullWidth maxWidth="md">
//                 <DialogContent dividers sx={{backgroundColor:"#e9ecef"}}>
//                     <Grid container spacing={2}>
//                         <Grid item md={3} xs={12}>
//                             <Stack spacing={2}>
//                                 <Stack direction={"row"} spacing={2} sx={{ cursor: 'pointer',backgroundColor:settingsType=="update"&&"#e3fafc" }} onClick={() => { handleSettingsType("update") }}>
//                                     <EditNoteIcon />
//                                     <Typography sx={{ fontSize: "15px" }} component="h5" variant="body"> Update Password </Typography>
//                                 </Stack>
//                                 <Stack direction={"row"} spacing={2} sx={{ cursor: 'pointer',backgroundColor:settingsType=="recover"&&"#e3fafc"}} onClick={() => { handleSettingsType("recover") }}>
//                                     <PasswordIcon />
//                                     <Typography sx={{ fontSize: "15px" }} component="h5" variant="body"> Recover Password </Typography>
//                                 </Stack>
//                             </Stack>
//                         </Grid>
//                         <Divider orientation="vertical" flexItem />
//                         <Grid item md={8} xs={12}>
//                             {settingsType === "update" &&
//                                 <Box
//                                     sx={{
//                                         my: 2,
//                                         display: "flex",
//                                         flexDirection: "column",
//                                         alignItems: "center",

//                                     }}
//                                 >
//                                     <Typography component="h2" variant="body">
//                                         Update Password
//                                     </Typography>
//                                     <Grid container spacing={2} direction="column" justifyContent="center" alignItems="center" pt={2}>
//                                         <Grid item>
//                                             <CustomTextField
//                                                 label="Current Password"
//                                                 type={showPassword.currentPassword ? 'text' : 'password'}
//                                                 variant="outlined"
//                                                 fullWidth
//                                                 required
//                                                 name='currentPassword'
//                                                 helperText={formErrors.currentPassword && formErrors.currentPassword || formErrors?.invalid
//                                                 }
//                                                 FormHelperTextProps={{ sx: { color: 'red' } }}
//                                                 value={formData.currentPassword}
//                                                 onChange={handleInputChange}
//                                                 InputProps={{
//                                                     endAdornment: (
//                                                         <InputAdornment position="end">
//                                                          <IconButton onClick={()=>{togglePasswordVisibility("currentPassword")}} disabled={!formData.currentPassword} edge="end">
//                                                                 {showPassword.currentPassword ? <VisibilityOff /> : <Visibility />}
//                                                             </IconButton>
//                                                         </InputAdornment>
//                                                     ),
//                                                 }}
//                                             />
//                                         </Grid>
//                                         <Grid item>
//                                             <CustomTextField
//                                                 label="New Password"
//                                                 type={showPassword.newPassword ? 'text' : 'password'}
//                                                 variant="outlined"
//                                                 name='newPassword'
//                                                 fullWidth
//                                                 required
//                                                 helperText={formErrors.newPassword && formErrors.newPassword || formErrors?.invalid
//                                                 }
//                                                 FormHelperTextProps={{ sx: { color: 'red' } }}
//                                                 value={formData.newPassword}
//                                                 onChange={handleInputChange}
//                                                 InputProps={{
//                                                     endAdornment: (
//                                                         <InputAdornment position="end">
//                                                          <IconButton onClick={()=>{togglePasswordVisibility("newPassword")}} disabled={!formData.newPassword} edge="end">
//                                                                 {showPassword.newPassword ? <VisibilityOff /> : <Visibility />}
//                                                             </IconButton>
//                                                         </InputAdornment>
//                                                     ),
//                                                 }}
//                                             />
//                                         </Grid>
//                                         <Grid item>
//                                             <CustomTextField
//                                                 label="Confirm Password"
//                                                 type={showPassword.confirmPassword ? 'text' : 'password'}
//                                                 variant="outlined"
//                                                 name='confirmPassword'
//                                                 fullWidth
//                                                 required
//                                                 helperText={formErrors.confirmPassword && formErrors.confirmPassword || formErrors?.invalid
//                                                 }
//                                                 FormHelperTextProps={{ sx: { color: 'red' } }}
//                                                 value={formData.confirmPassword}
//                                                 onChange={handleInputChange}
//                                                 InputProps={{
//                                                     endAdornment: (
//                                                         <InputAdornment position="end">
//                                                            <IconButton onClick={()=>{togglePasswordVisibility("confirmPassword")}} disabled={!formData.confirmPassword} edge="end">
//                                                                 {showPassword.confirmPassword ? <VisibilityOff /> : <Visibility />}
//                                                             </IconButton>
//                                                         </InputAdornment>
//                                                     ),
//                                                 }}
//                                             />
//                                         </Grid>
//                                         <Grid item>
//                                             <Button
//                                                 variant="contained"
//                                                 color="primary"
//                                                 fullWidth
//                                                 onClick={handleUpdate}
//                                             >
//                                                 {updatePasswordLoading ? (
//                                                     <BeatLoader color="#bfd7ed" size={12} margin={4} />
//                                                 ) : (
//                                                     "Update"
//                                                 )}
//                                             </Button>
//                                         </Grid>
//                                     </Grid>
//                                 </Box>
//                             }
//                             {settingsType === "recover" && settings.forgot &&
//                                 <Box
//                                     sx={{
//                                         my: 2,
//                                         display: "flex",
//                                         flexDirection: "column",
//                                         alignItems: "center",

//                                     }}
//                                 >
//                                     <Typography component="h2" variant="body">
//                                         Reset Your Password
//                                     </Typography>

//                                     <Box
//                                         component="form"
//                                         noValidate
//                                         sx={{ mt: 2 }}
//                                     >
//                                         <Stack direction={"column"} spacing={2} width={"100%"} pt={0}>
//                                             <CustomTextField
//                                                 label="Email"
//                                                 fullWidth
//                                                 variant="outlined"
//                                                 size="medium"
//                                                 type="email"
//                                                 required
//                                                 disabled
//                                                 // helperText={formErrors.email_id && formErrors.email_id}
//                                                 FormHelperTextProps={{ sx: { color: 'red' } }}
//                                                 value={email_id}
//                                                 onChange={(e) => setEmail_id(e.target.value)}
//                                                 InputProps={{
//                                                     endAdornment: (
//                                                         <InputAdornment position="end">
//                                                             <EmailIcon />
//                                                         </InputAdornment>
//                                                     ),
//                                                 }}
//                                             />
//                                         </Stack>
//                                         <Button
//                                             type="submit"
//                                             fullWidth
//                                             variant="contained"
//                                             sx={{ mt: 3, mb: 2 }}
//                                             // disabled={!formData?.email_id || !validateEmail(formData?.email_id)}
//                                             onClick={handleSendOtp}
//                                         >
//                                             {forgotLoad ? (
//                                                 <BeatLoader color="#bfd7ed" size={12} margin={4} />
//                                             ) : (
//                                                 "Send"
//                                             )}
//                                         </Button>
//                                     </Box>
//                                 </Box>
//                             }
//                             {settingsType === "recover" && settings.otp &&
//                                 <>
//                                     <Box
//                                         sx={{
//                                             my: 5,

//                                             display: "flex",
//                                             flexDirection: "column",
//                                             alignItems: "center",
//                                         }}
//                                     >
//                                         <Typography component="h2" variant="body">
//                                             OTP Verification
//                                         </Typography>
//                                         <Typography component="h6" variant="body" pt={2}>
//                                             Enter The  6-Digit OTP You Have Recieved
//                                         </Typography>
//                                         {(formErrors.otp || formErrors?.invalid) && (
//                                             <Typography variant="body1" color="error" pt={2}>
//                                                 {formErrors.otp || formErrors.invalid}
//                                             </Typography>
//                                         )}
//                                         <Stack direction="row" spacing={1} pt={2} justifyContent="center" alignItems="center">
//                                             {otp.map((digit, index) => (
//                                                 <TextField
//                                                     key={index}
//                                                     id={`otp-input-${index}`}
//                                                     value={digit}
//                                                     onChange={(e) => handleChange(e, index)}
//                                                     onKeyDown={(e) => handleBackspace(e, index)}
//                                                     variant="outlined"
//                                                     inputProps={{ maxLength: 1, style: { textAlign: "center" } }}
//                                                     sx={{ width: 50, height: 50, fontSize: "1.5rem" }}
//                                                 />
//                                             ))}
//                                         </Stack>
//                                         <Stack direction="row" alignItems="start" justifyContent="start" spacing={1} pt={3} mr={30}>
//                                             {forgotLoad ? (
//                                                 <BeatLoader color="#000" size={12} margin={4} />
//                                             ) : (
//                                                 <>
//                                                     {!isResendDisabled &&
//                                                         <Link
//                                                             onClick={handleSendOtp}
//                                                             sx={{
//                                                                 textDecoration: 'none',
//                                                                 cursor: isResendDisabled ? "not-allowed" : "pointer",
//                                                                 color: isResendDisabled ? "gray" : "#08313a",
//                                                                 mr: 2,
//                                                             }}
//                                                             disabled={isResendDisabled}
//                                                         >
//                                                             Resend OTP
//                                                         </Link>
//                                                     }
//                                                     {isResendDisabled && (
//                                                         <Typography variant="body2" style={{ color: '#08313a' }}>
//                                                             Resend after <span style={{ color: 'red' }}>{timer}</span> s
//                                                         </Typography>
//                                                     )}
//                                                 </>
//                                             )}

//                                         </Stack>
//                                         <Button
//                                             type="submit"
//                                             variant="contained"
//                                             sx={{ mt: 3, mb: 2, width: "50%" }}
//                                             onClick={handleVerify}
//                                             disabled={otp.join("").length != 6}
//                                         >
//                                             {verifyLoading ? (
//                                                 <BeatLoader color="#000" size={12} margin={4} />
//                                             ) : (
//                                                 "Verify"
//                                             )}
//                                         </Button>

//                                     </Box>
//                                 </>
//                             }
//                             {settingsType === "recover" && settings.password &&
//                                 <Box
//                                     sx={{
//                                         my: 5,
//                                         display: "flex",
//                                         flexDirection: "column",
//                                         alignItems: "center",

//                                     }}
//                                 >
//                                     <Typography component="h2" variant="body">
//                                         ReSet New Password
//                                     </Typography>
//                                     <Box
//                                         component="form"
//                                         noValidate
//                                         sx={{ mt: 1 }}
//                                     >
//                                         <Stack direction={"column"} spacing={2} width={"100%"} pt={2}>
//                                             <CustomTextField
//                                                 label="New Password"
//                                                 type={showPassword.newPassword ? 'text' : 'password'}
//                                                 variant="outlined"
//                                                 name='newPassword'
//                                                 fullWidth
//                                                 required
//                                                 helperText={formErrors.newPassword && formErrors.newPassword || formErrors?.invalid
//                                                 }
//                                                 FormHelperTextProps={{ sx: { color: 'red' } }}
//                                                 value={formData.newPassword}
//                                                 onChange={handleInputChange}
//                                                 InputProps={{
//                                                     endAdornment: (
//                                                         <InputAdornment position="end">
//                                                            <IconButton onClick={()=>{togglePasswordVisibility("newPassword")}} disabled={!formData.newPassword} edge="end">
//                                                                 {showPassword.newPassword ? <VisibilityOff /> : <Visibility />}
//                                                             </IconButton>
//                                                         </InputAdornment>
//                                                     ),
//                                                 }}
//                                             />
//                                             <CustomTextField
//                                                 label="Confirm Password"
//                                                 type={showPassword.confirmPassword ? 'text' : 'password'}
//                                                 variant="outlined"
//                                                 name='confirmPassword'
//                                                 fullWidth
//                                                 required
//                                                 helperText={formErrors.confirmPassword && formErrors.confirmPassword || formErrors?.invalid
//                                                 }
//                                                 FormHelperTextProps={{ sx: { color: 'red' } }}
//                                                 value={formData.confirmPassword}
//                                                 onChange={handleInputChange}
//                                                 InputProps={{
//                                                     endAdornment: (
//                                                         <InputAdornment position="end">
//                                                          <IconButton onClick={()=>{togglePasswordVisibility("confirmPassword")}} disabled={!formData.confirmPassword} edge="end">
//                                                                 {showPassword.confirmPassword ? <VisibilityOff /> : <Visibility />}
//                                                             </IconButton>
//                                                         </InputAdornment>
//                                                     ),
//                                                 }}
//                                             />
//                                         </Stack>
//                                         <Button
//                                             type="submit"
//                                             fullWidth
//                                             variant="contained"
//                                             sx={{ mt: 3, mb: 2 }}
//                                             onClick={handleReset}
//                                         >
//                                             {passwordLoading ? (
//                                                 <BeatLoader color="#bfd7ed" size={12} margin={4} />
//                                             ) : (
//                                                 "Save"
//                                             )}
//                                         </Button>
//                                     </Box>
//                                 </Box>
//                             }
//                         </Grid>
//                     </Grid>
//                 </DialogContent>
//             </Dialog>
//             <SuccessSnac
//                 open={openSuccess}
//                 successHandleClose={() => setOpenSuccess(false)}
//                 msg={msg}
//                 severity={severity}
//             />
//         </>
//     );
// }

// PasswordSettings.propTypes = {
//     onClose: PropTypes.func.isRequired,
//     open: PropTypes.bool.isRequired,
// };
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
// MUI imports removed - using Ant Design equivalents
// import { Grid, Stack, TextField, InputAdornment, Box, Link, IconButton } from '@mui/material';
import SuccessSnac from '../../../common/SuccessSnac/SuccessSnac';
import { startGetUpdateUserPassword } from '../../../../actions/user/user';
import { useDispatch, useSelector } from 'react-redux';
import { startForgotPassword, startUpdatePassword, startVerifyPassword } from '../../../../actions/Userauth/signIn';
// import Visibility from '@mui/icons-material/Visibility';
// import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Modal, Form, Input, Button, Divider, Typography, Row, Col, Flex } from 'antd';
import { EyeInvisibleOutlined, EyeOutlined, MailOutlined, LockOutlined, EditOutlined } from '@ant-design/icons';
import { BeatLoader } from 'react-spinners';
import { Tabs, Space } from "antd";
import { ShoppingCartOutlined, SearchOutlined, SaveOutlined, SendOutlined, AlertOutlined } from '@ant-design/icons';
const { TabPane } = Tabs;
export default function PasswordSettings(props) {
    const dispatch = useDispatch()
    const [activeTab, setActiveTab] = useState("update");
    const handleTabChange = (key) => {
        setActiveTab(key);
    };
    const { onClose, open } = props;
    const [settingsType, setSettingsType] = useState("update")
    const [formErrors, setFormErrors] = useState({});
    const [email_id, setEmail_id] = useState(localStorage.getItem("email_id"))
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ""
    })
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passData, setPassData] = useState({
        currentPassword: "",
        newPassword: "",
    });
    const [settings, setSettings] = useState({
        forgot: true,
        otp: false,
        password: false
    })
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [timer, setTimer] = useState(0);
    const [isResendDisabled, setIsResendDisabled] = useState(false);
    const [openSuccess, setOpenSuccess] = useState(false);
    const [msg, setMsg] = useState("");
    const [severity, setSeverity] = useState("success");
    const updatePasswordLoading = useSelector((state) => {
        return state.UsersSlice?.userUpdatePassword || false;
    });
    const forgotLoad = useSelector((state) => {
        return state.AuthSlice.otpLoading
    })
    const verifyLoading = useSelector((state) => {
        return state.AuthSlice.verifyLoading
    })
    const passwordLoading = useSelector((state) => {
        return state.AuthSlice.passwordLoading
    })
    const handleChange = (event, index) => {
        const value = event.target.value;
        if (/^[0-9]?$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);
            if (value && index < otp.length - 1) {
                document.getElementById(`otp-input-${index + 1}`).focus();
            }
        }
    };
    const handleBackspace = (event, index) => {
        if (event.key === "Backspace" && !otp[index] && index > 0) {
            document.getElementById(`otp-input-${index - 1}`).focus();
        }
    };
    const handleSettings = (data) => {
        {
            data == "forgot" &&
                setSettings({

                    forgot: true,
                    otp: false,
                    password: false
                })
            setFormErrors({})
        }
        {
            data == "otp" &&
                setSettings({

                    forgot: false,
                    otp: true,
                    password: false
                })
            setFormErrors({})
        }
        {
            data == "password" &&
                setSettings({

                    forgot: false,
                    otp: false,
                    password: true
                })
            setFormErrors({})
        }

    }
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    const handleUpdate = () => {
        const errors = {};
        if (!formData?.currentPassword || formData?.currentPassword.length === 0) {
            errors.currentPassword = "Current Password Is Required.";
        }
        if (formData?.newPassword && formData?.newPassword.length === 0 || formData?.newPassword.length < 8 ||
            !/[A-Z]/.test(formData?.newPassword) ||
            !/[0-9]/.test(formData?.newPassword) ||
            !/[!@#$%^&*(),.?":{}|<>]/.test(formData?.newPassword)) {
            errors.newPassword = "Enter a valid password (at least 8 characters, including 1 uppercase letter, 1 number, and 1 special character).";
        }
        if (formData?.currentPassword.trim().length == 0) {
            errors.confirmPassword = "Confirm Password Is Required.";
        }
        if (formData?.newPassword.trim().length == 0) {
            errors.newPassword = "New Password Is Required.";
        }
        if (formData?.currentPassword && formData?.newPassword && formData?.currentPassword === formData?.newPassword) {
            errors.confirmPassword = "The new password cannot be the same as the current password. Please choose a different password.";
        }
        if (formData?.newPassword !== formData?.confirmPassword) {
            errors.confirmPassword = "Please ensure both passwords match before proceeding.";

        }
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }
        const passwordData = { ...formData, id: localStorage.getItem("userId"), email: localStorage.getItem("email_id") };
        console.log(passwordData, 'passss')
        dispatch(startGetUpdateUserPassword(passwordData)).then((result) => {
            if (result.meta.requestStatus === "fulfilled") {
                setFormData({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ""
                })
                onClose()
            }
        });
    }
    const handleSettingsType = (data) => {
        setFormErrors({})
        setSettingsType(data)
        handleSettings("forgot")
    }
    const handleSendOtp = (values) => {
        dispatch(startForgotPassword({ email: localStorage.getItem("email_id") }))
            .then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    setIsResendDisabled(true);
                    setTimer(120);
                    handleSettings("otp")
                    setFormErrors({})
                } else {
                    setFormErrors({ email_id: "Email Is Not Exist" })
                }
            })
    };
    const handleVerify = (values) => {
        event.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(localStorage.getItem("email_id"))) {
            return setFormErrors({ email_id: "Enter a valid email" })
        }
        const data = {
            email: localStorage.getItem("email_id"),
            otp: values.otp
        }
        console.log(data, 'data')
        dispatch(startVerifyPassword(data))
            .then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    handleSettings("password")
                    setFormErrors({})
                    setOtp(new Array(6).fill(""))
                } else {
                    setFormErrors({ otp: "Invalid OTP" })
                    setOtp(new Array(6).fill(""))
                }
            })
    };
    const handleReset = (values) => {
        console.log(values, 'vaaa')
        const data = {
            email: localStorage.getItem("email_id"),
            newPass: values?.newPassword
        };
        console.log(data, 'data')
        dispatch(startUpdatePassword(data))
            .then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    setMsg("Updated Successfully!");
                    setSeverity("success");
                    setOpenSuccess(true);
                    setFormErrors({})
                    handleSettings("forgot")
                    onClose()
                }
            })
    };
    useEffect(() => {
        let interval;
        if (isResendDisabled && timer > 0) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        } else if (timer === 0) {
            setIsResendDisabled(false);
        }
        return () => clearInterval(interval);
    }, [isResendDisabled, timer]);
    const handlePasswordUpdate = () => {
        const passwordData = { ...passData, id: localStorage.getItem("userId"), email: localStorage.getItem("email_id") };
        dispatch(startGetUpdateUserPassword(passwordData)).then((result) => {
            if (result.meta.requestStatus === "fulfilled") {
                setPassData((prevData) => ({
                    ...prevData,
                    newPassword: "",
                    currentPassword: "",
                }));
                setConfirmPassword("");
                setMsg("New Password Updated Successfully!");
                setSeverity("success");
                setOpenSuccess(true);
            }
        });
    };
    return (
        <>
            {/* <Dialog onClose={onClose} open={open} fullWidth maxWidth="md">
                <DialogContent dividers sx={{backgroundColor:"#e9ecef"}}>
                    <Grid container spacing={2}>
                        <Grid item md={3} xs={12}>
                            <Stack spacing={2}>
                                <Stack direction={"row"} spacing={2} sx={{ cursor: 'pointer',backgroundColor:settingsType=="update"&&"#e3fafc" }} onClick={() => { handleSettingsType("update") }}>
                                    <EditNoteIcon />
                                    <Typography sx={{ fontSize: "15px" }} component="h5" variant="body"> Update Password </Typography>
                                </Stack>
                                <Stack direction={"row"} spacing={2} sx={{ cursor: 'pointer',backgroundColor:settingsType=="recover"&&"#e3fafc"}} onClick={() => { handleSettingsType("recover") }}>
                                    <PasswordIcon />
                                    <Typography sx={{ fontSize: "15px" }} component="h5" variant="body"> Recover Password </Typography>
                                </Stack>
                            </Stack>
                        </Grid>
                        <Divider orientation="vertical" flexItem />
                        <Grid item md={8} xs={12}>
                            {settingsType === "update" &&
                                <Box
                                    sx={{
                                        my: 2,
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",

                                    }}
                                >
                                    <Typography component="h2" variant="body">
                                        Update Password
                                    </Typography>
                                    <Grid container spacing={2} direction="column" justifyContent="center" alignItems="center" pt={2}>
                                        <Grid item>
                                            <CustomTextField
                                                label="Current Password"
                                                type={showPassword.currentPassword ? 'text' : 'password'}
                                                variant="outlined"
                                                fullWidth
                                                required
                                                name='currentPassword'
                                                helperText={formErrors.currentPassword && formErrors.currentPassword || formErrors?.invalid
                                                }
                                                FormHelperTextProps={{ sx: { color: 'red' } }}
                                                value={formData.currentPassword}
                                                onChange={handleInputChange}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                         <IconButton onClick={()=>{togglePasswordVisibility("currentPassword")}} disabled={!formData.currentPassword} edge="end">
                                                                {showPassword.currentPassword ? <VisibilityOff /> : <Visibility />}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <Grid item>
                                            <CustomTextField
                                                label="New Password"
                                                type={showPassword.newPassword ? 'text' : 'password'}
                                                variant="outlined"
                                                name='newPassword'
                                                fullWidth
                                                required
                                                helperText={formErrors.newPassword && formErrors.newPassword || formErrors?.invalid
                                                }
                                                FormHelperTextProps={{ sx: { color: 'red' } }}
                                                value={formData.newPassword}
                                                onChange={handleInputChange}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                         <IconButton onClick={()=>{togglePasswordVisibility("newPassword")}} disabled={!formData.newPassword} edge="end">
                                                                {showPassword.newPassword ? <VisibilityOff /> : <Visibility />}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <Grid item>
                                            <CustomTextField
                                                label="Confirm Password"
                                                type={showPassword.confirmPassword ? 'text' : 'password'}
                                                variant="outlined"
                                                name='confirmPassword'
                                                fullWidth
                                                required
                                                helperText={formErrors.confirmPassword && formErrors.confirmPassword || formErrors?.invalid
                                                }
                                                FormHelperTextProps={{ sx: { color: 'red' } }}
                                                value={formData.confirmPassword}
                                                onChange={handleInputChange}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                           <IconButton onClick={()=>{togglePasswordVisibility("confirmPassword")}} disabled={!formData.confirmPassword} edge="end">
                                                                {showPassword.confirmPassword ? <VisibilityOff /> : <Visibility />}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <Grid item>
                                            <Button
                                                variant="contained"
                                                color="primary"
                                                fullWidth
                                                onClick={handleUpdate}
                                            >
                                                {updatePasswordLoading ? (
                                                    <BeatLoader color="#bfd7ed" size={12} margin={4} />
                                                ) : (
                                                    "Update"
                                                )}
                                            </Button>
                                        </Grid>
                                    </Grid>
                                </Box>
                            }
                            {settingsType === "recover" && settings.forgot &&
                                <Box
                                    sx={{
                                        my: 2,
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",

                                    }}
                                >
                                    <Typography component="h2" variant="body">
                                        Reset Your Password
                                    </Typography>

                                    <Box
                                        component="form"
                                        noValidate
                                        sx={{ mt: 2 }}
                                    >
                                        <Stack direction={"column"} spacing={2} width={"100%"} pt={0}>
                                            <CustomTextField
                                                label="Email"
                                                fullWidth
                                                variant="outlined"
                                                size="medium"
                                                type="email"
                                                required
                                                disabled
                                                // helperText={formErrors.email_id && formErrors.email_id}
                                                FormHelperTextProps={{ sx: { color: 'red' } }}
                                                value={email_id}
                                                onChange={(e) => setEmail_id(e.target.value)}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                            <EmailIcon />
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Stack>
                                        <Button
                                            type="submit"
                                            fullWidth
                                            variant="contained"
                                            sx={{ mt: 3, mb: 2 }}
                                            // disabled={!formData?.email_id || !validateEmail(formData?.email_id)}
                                            onClick={handleSendOtp}
                                        >
                                            {forgotLoad ? (
                                                <BeatLoader color="#bfd7ed" size={12} margin={4} />
                                            ) : (
                                                "Send"
                                            )}
                                        </Button>
                                    </Box>
                                </Box>
                            }
                            {settingsType === "recover" && settings.otp &&
                                <>
                                    <Box
                                        sx={{
                                            my: 5,

                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                        }}
                                    >
                                        <Typography component="h2" variant="body">
                                            OTP Verification
                                        </Typography>
                                        <Typography component="h6" variant="body" pt={2}>
                                            Enter The  6-Digit OTP You Have Recieved
                                        </Typography>
                                        {(formErrors.otp || formErrors?.invalid) && (
                                            <Typography variant="body1" color="error" pt={2}>
                                                {formErrors.otp || formErrors.invalid}
                                            </Typography>
                                        )}
                                        <Stack direction="row" spacing={1} pt={2} justifyContent="center" alignItems="center">
                                            {otp.map((digit, index) => (
                                                <TextField
                                                    key={index}
                                                    id={`otp-input-${index}`}
                                                    value={digit}
                                                    onChange={(e) => handleChange(e, index)}
                                                    onKeyDown={(e) => handleBackspace(e, index)}
                                                    variant="outlined"
                                                    inputProps={{ maxLength: 1, style: { textAlign: "center" } }}
                                                    sx={{ width: 50, height: 50, fontSize: "1.5rem" }}
                                                />
                                            ))}
                                        </Stack>
                                        <Stack direction="row" alignItems="start" justifyContent="start" spacing={1} pt={3} mr={30}>
                                            {forgotLoad ? (
                                                <BeatLoader color="#000" size={12} margin={4} />
                                            ) : (
                                                <>
                                                    {!isResendDisabled &&
                                                        <Link
                                                            onClick={handleSendOtp}
                                                            sx={{
                                                                textDecoration: 'none',
                                                                cursor: isResendDisabled ? "not-allowed" : "pointer",
                                                                color: isResendDisabled ? "gray" : "#08313a",
                                                                mr: 2,
                                                            }}
                                                            disabled={isResendDisabled}
                                                        >
                                                            Resend OTP
                                                        </Link>
                                                    }
                                                    {isResendDisabled && (
                                                        <Typography variant="body2" style={{ color: '#08313a' }}>
                                                            Resend after <span style={{ color: 'red' }}>{timer}</span> s
                                                        </Typography>
                                                    )}
                                                </>
                                            )}

                                        </Stack>
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            sx={{ mt: 3, mb: 2, width: "50%" }}
                                            onClick={handleVerify}
                                            disabled={otp.join("").length != 6}
                                        >
                                            {verifyLoading ? (
                                                <BeatLoader color="#000" size={12} margin={4} />
                                            ) : (
                                                "Verify"
                                            )}
                                        </Button>

                                    </Box>
                                </>
                            }
                            {settingsType === "recover" && settings.password &&
                                <Box
                                    sx={{
                                        my: 5,
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",

                                    }}
                                >
                                    <Typography component="h2" variant="body">
                                        ReSet New Password
                                    </Typography>
                                    <Box
                                        component="form"
                                        noValidate
                                        sx={{ mt: 1 }}
                                    >
                                        <Stack direction={"column"} spacing={2} width={"100%"} pt={2}>
                                            <CustomTextField
                                                label="New Password"
                                                type={showPassword.newPassword ? 'text' : 'password'}
                                                variant="outlined"
                                                name='newPassword'
                                                fullWidth
                                                required
                                                helperText={formErrors.newPassword && formErrors.newPassword || formErrors?.invalid
                                                }
                                                FormHelperTextProps={{ sx: { color: 'red' } }}
                                                value={formData.newPassword}
                                                onChange={handleInputChange}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                           <IconButton onClick={()=>{togglePasswordVisibility("newPassword")}} disabled={!formData.newPassword} edge="end">
                                                                {showPassword.newPassword ? <VisibilityOff /> : <Visibility />}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                            <CustomTextField
                                                label="Confirm Password"
                                                type={showPassword.confirmPassword ? 'text' : 'password'}
                                                variant="outlined"
                                                name='confirmPassword'
                                                fullWidth
                                                required
                                                helperText={formErrors.confirmPassword && formErrors.confirmPassword || formErrors?.invalid
                                                }
                                                FormHelperTextProps={{ sx: { color: 'red' } }}
                                                value={formData.confirmPassword}
                                                onChange={handleInputChange}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                         <IconButton onClick={()=>{togglePasswordVisibility("confirmPassword")}} disabled={!formData.confirmPassword} edge="end">
                                                                {showPassword.confirmPassword ? <VisibilityOff /> : <Visibility />}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Stack>
                                        <Button
                                            type="submit"
                                            fullWidth
                                            variant="contained"
                                            sx={{ mt: 3, mb: 2 }}
                                            onClick={handleReset}
                                        >
                                            {passwordLoading ? (
                                                <BeatLoader color="#bfd7ed" size={12} margin={4} />
                                            ) : (
                                                "Save"
                                            )}
                                        </Button>
                                    </Box>
                                </Box>
                            }
                        </Grid>
                    </Grid>
                </DialogContent>
            </Dialog> */}
            <Modal
                title={"Passwored Settings"}
                open={open}
                onCancel={onClose}
                footer={null}
                width={700}
                centered
                styles={{ body: { backgroundColor: "#e7f5ff" } }}
            >
                <Tabs
                    size="small"
                    activeKey={activeTab}
                    onChange={handleTabChange}
                    tabPosition="top"
                    type="card"
                    style={{ marginTop: "10px", padding: "10px" }}
                >
                    <TabPane
                        tab={
                            <Space
                                style={{
                                    color: activeTab === "update" ? "black" : "#000",
                                    backgroundColor:
                                        activeTab === "update" ? "#ffd8a8" : "#fff4e6",
                                    padding: "0 16px",
                                    borderRadius: "10px",
                                }}
                            >
                                Update Password
                            </Space>
                        }
                        key="update"
                    >
                        <Flex
                            style={{
                                margin: '20px 30px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                            }}
                        >

                            <Form layout="vertical" size="small" onFinish={handlePasswordUpdate}
                                style={{
                                    maxWidth: 300,
                                    width: '100%',
                                }}>
                                <Form.Item
                                    name="Current password"
                                    label="Current Password"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input your Current password!',
                                        },
                                    ]}
                                >
                                    <Input.Password
                                        placeholder="Enter current password"
                                        value={passData.currentPassword || ""}
                                        name="currentPassword"
                                        onChange={(e) => handleChange(e)}
                                        maxLength={150}
                                    />
                                </Form.Item>
                                <Form.Item
                                    name="password"
                                    label="New Password"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input your new password!',
                                        },
                                        {
                                            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                            message:
                                                'Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
                                        },
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                if (!value || getFieldValue('Current password') !== value) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(
                                                    new Error('The new password must not be the same as the current password!')
                                                );
                                            },
                                        }),
                                    ]}
                                    hasFeedback
                                >
                                    <Input.Password
                                        placeholder="Enter new password"
                                        value={passData.newPassword || ""}
                                        name="newPassword"
                                        onChange={(e) => handleChange(e)}
                                        maxLength={150}
                                    />
                                </Form.Item>
                                <Form.Item
                                    name="confirm_password"
                                    label="Confirm Password"
                                    dependencies={['password']}
                                    hasFeedback
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please confirm your password!',
                                        },
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                if (!value || getFieldValue('password') === value) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(new Error('The new password that you entered do not match!'));
                                            },
                                        }),
                                    ]}
                                >
                                    <Input.Password
                                        placeholder="Confirm new password"
                                        value={confirmPassword || ""}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        maxLength={150}
                                    />
                                </Form.Item>
                                <Row justify="center" gutter={[0, 16]}>
                                    <Col>
                                        <Button
                                            // loading={updatePasswordLoading}
                                            type="primary"
                                            htmlType="submit"
                                            // disabled={updatePasswordLoading}
                                            icon={<SaveOutlined />}
                                        // style={{ backgroundColor: "#0c4160" }}
                                        >
                                            Update
                                        </Button>

                                    </Col>
                                </Row>
                            </Form>
                        </Flex>

                    </TabPane>
                    <TabPane

                        tab={
                            <Space
                                style={{
                                    color: activeTab === "reset" ? "black" : "#000",
                                    backgroundColor:
                                        activeTab === "reset" ? "#ffd8a8" : "#fff4e6",
                                    padding: "0 16px",
                                    borderRadius: "10px",
                                }}
                            >
                                Reset password
                            </Space>
                        }
                        key="reset"
                    >
                        {
                            settings.forgot && (
                                <Flex
                                    style={{
                                        // margin: '20px 30px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Typography.Title level={2}>Reset Your Password</Typography.Title>
                                    <Typography.Text type="secondary">
                                        Please click the button belllow to send an OTP to the registered login email.
                                    </Typography.Text>
                                    <Form
                                        name="forgot_password"
                                        layout="vertical"
                                        onFinish={handleSendOtp}

                                    >
                                        {/* <Form.Item
                                            label="Email"
                                            name="email"
                                            rules={[
                                                { required: true, message: 'Please input your email address!' },
                                                { type: 'email', message: 'Please enter a valid email!' },
                                            ]}
                                            help={formErrors.email_id}
                                            validateStatus={formErrors.email_id ? 'error' : 'success'}
                                        >
                                            <Input
                                                type="email"
                                                placeholder="Enter your email"
                                                prefix={<MailOutlined />}
                                                value={email_id}
                                                onChange={(e) => setEmail_id(e.target.value)}
                                            />
                                        </Form.Item> */}

                                        <Form.Item label={null} style={{ marginTop: 30 }} >
                                            <Button
                                                style={{
                                                    marginBottom: "5px",
                                                    cursor: "pointer",
                                                    width: "100%",
                                                    background: "linear-gradient(15deg,#1971c2,#1864ab)",
                                                }}

                                                loading={forgotLoad}
                                                type="primary"
                                                htmlType="submit"
                                                block
                                                icon={<SendOutlined
                                                    style={{
                                                        fontSize: "16px",
                                                        color: "#000",
                                                        cursor: "pointer",
                                                        transition: "transform 0.3s ease, z-index 0s ease 0.3s",
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.transform = "scale(1.2)";
                                                        e.currentTarget.style.zIndex = "10";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.transform = "scale(1)";
                                                        e.currentTarget.style.zIndex = "1";
                                                    }} />}
                                                iconPosition="end"
                                            >
                                                Send OTP
                                            </Button>
                                        </Form.Item>
                                    </Form>
                                </Flex>
                            )
                        }
                        {
                            settings.otp && (
                                <Flex
                                    style={{
                                        // margin: '20px 30px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Typography.Title level={2}>   OTP Verification</Typography.Title>
                                    <Typography.Text type="secondary">
                                        Enter The  6-Digit OTP You Have Recieved
                                    </Typography.Text>
                                    <Form
                                        name="forgot_password"
                                        layout="vertical"
                                        style={{ width: '100%', maxWidth: 350, marginTop: 10, padding: "30px" }}
                                        onFinish={handleVerify}

                                    >
                                        <Form.Item
                                            label=""
                                            name="otp"
                                            rules={[
                                                { required: true, message: 'Please enter your otp!' },
                                            ]}
                                            help={formErrors.otp}
                                            validateStatus={formErrors.otp ? 'error' : 'success'}
                                        >
                                            <Input.OTP mask="🔒" onChange={(e) => { setOtp(e.target.value) }} />
                                        </Form.Item>
                                        <Flex style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Form.Item
                                                style={{
                                                    marginBottom: "5px",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                {!isResendDisabled && (
                                                    <Link
                                                        onClick={handleSendOtp}
                                                        sx={{
                                                            textDecoration: 'none',
                                                            cursor: isResendDisabled ? "not-allowed" : "pointer",
                                                            color: isResendDisabled ? "gray" : "#08313a",
                                                        }}
                                                        disabled={isResendDisabled}
                                                    >
                                                        Resend OTP
                                                    </Link>
                                                )}
                                                {isResendDisabled && (
                                                    <Typography variant="body2" style={{ color: '#08313a' }}>
                                                        Resend after <span style={{ color: 'red' }}>{timer}</span> s
                                                    </Typography>
                                                )}
                                            </Form.Item>
                                        </Flex>

                                        <Form.Item>
                                            <Button
                                                style={{
                                                    marginBottom: "5px",
                                                    cursor: "pointer",
                                                    width: "50%",
                                                    background: "linear-gradient(15deg,#1971c2,#1864ab)",
                                                }}
                                                loading={forgotLoad}
                                                type="primary"
                                                htmlType="submit"
                                                block
                                                icon={<AlertOutlined
                                                    style={{
                                                        fontSize: "16px",
                                                        color: "#000",
                                                        cursor: "pointer",
                                                        transition: "transform 0.3s ease, z-index 0s ease 0.3s",
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.transform = "scale(1.2)";
                                                        e.currentTarget.style.zIndex = "10";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.transform = "scale(1)";
                                                        e.currentTarget.style.zIndex = "1";
                                                    }}
                                                />}

                                            >
                                                Verify Otp
                                            </Button>
                                        </Form.Item>

                                    </Form>
                                </Flex>
                            )
                        }
                        {settings.password &&
                            <Flex
                                style={{
                                    // margin: '20px 30px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                }}
                            >

                                <Typography.Title level={2}> ReSet Password</Typography.Title>
                                <Form
                                    size='small'
                                    name="basic"
                                    style={{
                                        maxWidth: 300,
                                        width: '100%',
                                    }}
                                    initialValues={{
                                        remember: true,
                                    }}
                                    autoComplete="off"
                                    onFinish={handleReset}
                                    layout="vertical"
                                >
                                    <Form.Item
                                        name="password"
                                        label="Password"
                                        rules={[
                                            {
                                                required: true,
                                                message: 'Please input your password!',
                                            },
                                            {
                                                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                                message: 'Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
                                            },
                                        ]}
                                        hasFeedback
                                    >
                                        <Input.Password onChange={(e) => setPassword(e.target.value)} />
                                    </Form.Item>
                                    <Form.Item
                                        name="confirm_password"
                                        label="Confirm Password"
                                        dependencies={['password']}
                                        hasFeedback
                                        rules={[
                                            {
                                                required: true,
                                                message: 'Please confirm your password!',
                                            },
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    if (!value || getFieldValue('password') === value) {
                                                        return Promise.resolve();
                                                    }
                                                    return Promise.reject(new Error('The new password that you entered do not match!'));
                                                },
                                            }),
                                        ]}
                                    >
                                        <Input.Password />
                                    </Form.Item>
                                    {/* <Form.Item > */}
                                    <Col style={{ textAlign: "center" }}>
                                        <Button
                                            style={{
                                                marginBottom: "5px",
                                                cursor: "pointer",
                                                width: "50%",
                                                background: "linear-gradient(15deg,#1971c2,#1864ab)",
                                            }}
                                            loading={passwordLoading}
                                            type="primary"
                                            htmlType="submit"
                                            block
                                            icon={<SendOutlined
                                                style={{
                                                    fontSize: "16px",
                                                    color: "#000",
                                                    cursor: "pointer",
                                                    transition: "transform 0.3s ease, z-index 0s ease 0.3s",
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.transform = "scale(1.2)";
                                                    e.currentTarget.style.zIndex = "10";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.transform = "scale(1)";
                                                    e.currentTarget.style.zIndex = "1";
                                                }}
                                            />}
                                            iconPosition="end"
                                        >
                                            Submit
                                        </Button>
                                    </Col>

                                    {/* </Form.Item> */}

                                </Form>
                            </Flex>
                        }
                    </TabPane>
                </Tabs>
            </Modal>
            <SuccessSnac
                open={openSuccess}
                successHandleClose={() => setOpenSuccess(false)}
                msg={msg}
                severity={severity}
            />
        </>
    );
}

PasswordSettings.propTypes = {
    onClose: PropTypes.func.isRequired,
    open: PropTypes.bool.isRequired,
};
