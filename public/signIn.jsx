import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import { startLoginUser, startForceLogOut } from "../../../actions/Userauth/signIn";
import { useNavigate } from "react-router";
import loginImage from "../../../../public/voxpro_Logo.png";
import { useState } from "react";
import { Grid2, InputAdornment, Stack } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import logo from "../../../../public/voxpro.ico"
import LogoutIcon from '@mui/icons-material/Logout';
import { startForgotPassword, startVerifyPassword, startUpdatePassword } from "../../../actions/Userauth/signIn";
import { useEffect } from "react";
import { BeatLoader } from "react-spinners";
import loginIm from "../../../../public/login.svg";
import otpImage from "../../../../public/otp.svg";
import forgotImage from "../../../../public/forgot.svg"
import passwordImage from "../../../../public/password.svg"
function Copyright(props) {
    return (
        <Typography
            variant="body2"
            color="text.secondary"
            align="center"
            {...props}
        >
            {"Copyright © "}
            <Link
                color="inherit"
                href="https://www.voxprosolutions.com/"
                target="_blank"
            >
                VoxPro Solutions Pvt Ltd
            </Link>
            {"  "}
            {new Date().getFullYear()}
            {"."}
        </Typography>
    );
}
const CustomTextField = styled(TextField)(({ theme }) => ({
    width: '100%',
    maxWidth: 600,
    minWidth: 400,
    '& .MuiInputBase-root': {
        height: 45,
        fontSize: '0.9rem',
        borderRadius: '10px',
        backgroundColor: '#f5f5f5',
        '&:before': {
            borderBottom: 'none',
        },
        '&:after': {
            borderBottom: 'none',
        },
        '&:hover:not(.Mui-disabled):before': {
            borderBottom: 'none',
        },
    },
    '& .MuiInputLabel-root': {
        fontSize: '1rem',
    },
}));
const defaultTheme = createTheme();
export default function SignIn() {
    const token = localStorage.getItem("token");
    const roles = localStorage.getItem("roles");
    const dispatch = useDispatch();
    const [settings, setSettings] = useState({
        signIn: true,
        forgot: false,
        otp: false,
        password: false
    })
    const navigate = useNavigate();
    const [email_id, setEmail_id] = useState('');
    const [password, setPassword] = useState('');
    const [confirm_password, setConfirm_password] = useState('')
    const [formErrors, setFormErrors] = useState({});
    const [open, setOpen] = React.useState(false);
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [isResendDisabled, setIsResendDisabled] = useState(false);
    const [timer, setTimer] = useState(0);
    const backgroundImage = settings.signIn ? loginIm :settings.forgot?forgotImage:settings.otp? otpImage:passwordImage
    const signInLoad = useSelector((state) => {
        return state.AuthSlice.loginLoading
    })
    const forgotLoad = useSelector((state) => {
        return state.AuthSlice.otpLoading
    })
    const verifyLoading = useSelector((state) => {
        return state.AuthSlice.verifyLoading
    })
    const passwordLoading = useSelector((state) => {
        return state.AuthSlice.passwordLoading
    })
    const handleSettings = (data) => {
        {
            data == "signIn" &&
                setSettings({
                    signIn: true,
                    forgot: false,
                    otp: false,
                    password: false
                })
            setFormErrors({})
        }
        {
            data == "forgot" &&
                setSettings({
                    signIn: false,
                    forgot: true,
                    otp: false,
                    password: false
                })
            setFormErrors({})
        }
        {
            data == "otp" &&
                setSettings({
                    signIn: false,
                    forgot: false,
                    otp: true,
                    password: false
                })
            setFormErrors({})
        }
        {
            data == "password" &&
                setSettings({
                    signIn: false,
                    forgot: false,
                    otp: false,
                    password: true
                })
            setFormErrors({})
        }

    }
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
    const handleVerify = (event) => {
        event.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email_id)) {
            return setFormErrors({ email_id: "Enter a valid email" })
        }
        const data = {
            email: email_id,
            otp: otp.join("")
        }
        dispatch(startVerifyPassword(data))
            .then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    handleSettings("password")
                    setPassword("")
                    setConfirm_password("")
                    setFormErrors({})
                    setOtp(new Array(6).fill(""))
                } else {
                    setFormErrors({ otp: "Invalid OTP" })
                    setOtp(new Array(6).fill(""))
                }
            })
            .catch((err) => {
                console.log(err, 'err')
            })
    };
    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    const validation = () => {
        const errors = {};
        if (!email_id) {
            errors.email_id = "Email is required";
        } else if (!validateEmail(email_id)) {
            errors.email_id = "Enter a valid email";
        }

        if (!password) {
            errors.password = "Enter a valid Password";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };
    const handleSend = (event) => {
        event.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email_id)) {
            return setFormErrors({ email_id: "Enter a valid email" })
        }
        dispatch(startForgotPassword({ email: email_id }))
            .then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    setIsResendDisabled(true);
                    setTimer(120);
                    setOtp(new Array(6).fill(""))
                    setFormErrors({})
                    handleSettings("otp")
                } else {
                    setFormErrors({ email_id: "Email Is Not Exist" })
                }
            })
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (validation()) {
            const formData = { email_id, password };
            dispatch(startLoginUser(formData)).then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    { res.payload.role && res.payload.role === "admin" ? navigate("/dashboard") : navigate("/dashboard") }
                } else if (res.error.message === "user has already login") {
                    handleClickOpen()
                } else if (res.error.message === 'Invalid username or password.') {
                    setFormErrors({ invalid: 'Invalid username or password.' });
                }
            })
        }
    };
    const handleForceLogOut = () => {
        dispatch(startForceLogOut({ email_id, password }))
            .then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    { res.payload.role && res.payload.role === "admin" ? navigate("/dashboard") : navigate("/dashboard") }
                }
            })
    }
    const handleUpdate = (e) => {
        e.preventDefault();
        const errors = {};
        if (password.length === 0 || password.length < 6 ||
            !/[A-Z]/.test(password) ||
            !/[0-9]/.test(password) ||
            !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            errors.password = "Enter a valid password (at least 6 characters, including 1 uppercase letter, 1 number, and 1 special character).";
        }
        if (confirm_password.length === 0 || confirm_password.length < 6 ||
            !/[A-Z]/.test(confirm_password) ||
            !/[0-9]/.test(confirm_password) ||
            !/[!@#$%^&*(),.?":{}|<>]/.test(confirm_password)) {
            errors.confirm_password = "Confirm password: at least 6 characters, including 1 uppercase letter, 1 number, and 1 special character.";
        }
        if (password !== confirm_password) {
            errors.confirm_password = "Passwords do not match.";
        }
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }
        const data = {
            email: email_id,
            newPass: password
        };
        dispatch(startUpdatePassword(data))
            .then((res) => {
                if (res.meta.requestStatus === "fulfilled") {
                    setConfirm_password("")
                    handleSettings("signIn")
                }
            })
    };
    useEffect(() => {
        if (token === null) {
            navigate("/");
        } else {
            navigate("/dashboard");
        }
    }, [token, roles]);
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
    return (
        <ThemeProvider theme={defaultTheme}>
            <Grid container component="main" sx={{ height: "100vh" }}>
                <CssBaseline />
                <Grid
                    item
                    xs={false}
                    sm={4}
                    md={7}
                    sx={{
                        backgroundImage: `url(${backgroundImage})`,
                        backgroundRepeat: "no-repeat",
                        backgroundColor: (t) =>
                            t.palette.mode === "light"
                                ? t.palette.grey[50]
                                : t.palette.grey[900],
                        backgroundSize: "50% 50%",
                        backgroundPosition: "center",
                    }}
                />
                <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
                    {settings.signIn &&
                        <Box
                            sx={{
                                my: 15,
                                mx: 4,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",

                            }}
                        >
                            <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
                                <LockOutlinedIcon />
                            </Avatar>
                            <Typography component="h1" variant="h5">
                                Sign in
                            </Typography>
                            <Box
                                component="form"
                                noValidate
                                onSubmit={handleSubmit}
                                sx={{ mt: 1 }}
                            >
                                <Stack direction={"column"} spacing={2} width={"100%"}>
                                    <CustomTextField
                                        label="Email"
                                        fullWidth
                                        variant="filled"
                                        size="medium"
                                        type="email"
                                        required
                                        helperText={formErrors.email_id && formErrors.email_id}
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
                                    <CustomTextField
                                        label="Password"
                                        fullWidth
                                        variant="filled"
                                        size="medium"
                                        required
                                        type="password"
                                        helperText={formErrors.password && formErrors.password || formErrors?.invalid
                                        }
                                        FormHelperTextProps={{ sx: { color: 'red' } }}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <LockIcon />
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
                                >
                                    {signInLoad ? (
                                        <BeatLoader color="#bfd7ed" size={12} margin={4} />
                                    ) : (
                                        " Sign IN"
                                    )}

                                </Button>
                                <Link
                                    onClick={() => { handleSettings("forgot") }}
                                    style={{ textDecoration: 'none', cursor: "pointer" }}
                                >
                                    Forgot Password
                                </Link>
                                <Copyright sx={{ mt: 5 }} />
                            </Box>
                        </Box>
                    }
                    {settings.forgot &&
                        <Box
                            sx={{
                                my: 20,
                                mx: 4,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",

                            }}
                        >
                            <Typography component="h2" variant="body">
                                Reset Your Password
                            </Typography>

                            <Typography component="h5" variant="body" pt={2}>
                            Please enter your email address to receive OTP
                            </Typography>
                            <Box
                                component="form"
                                noValidate
                                onSubmit={handleSend}
                                sx={{ mt: 1 }}
                            >
                                <Stack direction={"column"} spacing={2} width={"100%"} pt={0}>
                                    <CustomTextField
                                        label="Email"
                                        fullWidth
                                        variant="filled"
                                        size="medium"
                                        type="email"
                                        required
                                        helperText={formErrors.email_id && formErrors.email_id}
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
                                    disabled={!email_id || !validateEmail(email_id)}
                                    onClick={handleSend}
                                >
                                    {forgotLoad ? (
                                        <BeatLoader color="#bfd7ed" size={12} margin={4} />
                                    ) : (
                                        "Send"
                                    )}
                                </Button>
                                <Link
                                    onClick={() => { handleSettings("signIn") }}
                                    style={{ textDecoration: 'none', cursor: "pointer" }}
                                >
                                    Login Account
                                </Link>
                                <Copyright sx={{ mt: 5 }} />
                            </Box>
                        </Box>
                    }
                    {settings.otp &&
                        <>
                            <Box
                                sx={{
                                    my: 20,
                                    mx: 4,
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
                                                    onClick={handleSend}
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
                                <Copyright sx={{ mt: 5 }} />
                            </Box>
                        </>
                    }
                    {settings.password &&
                        <Box
                            sx={{
                                my: 20,
                                mx: 4,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",

                            }}
                        >
                            <Typography component="h2" variant="body">
                                ReSet Password
                            </Typography>
                            <Box
                                component="form"
                                noValidate
                                onSubmit={handleSend}
                                sx={{ mt: 1 }}
                            >
                                <Stack direction={"column"} spacing={2} width={"100%"}>
                                    <CustomTextField
                                        label="Password"
                                        fullWidth
                                        variant="filled"
                                        size="medium"
                                        required
                                        type="password"
                                        helperText={formErrors.password && formErrors.password || formErrors?.invalid
                                        }
                                        FormHelperTextProps={{ sx: { color: 'red' } }}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <LockIcon />
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                    <CustomTextField
                                        label=" Confirm Password"
                                        fullWidth
                                        variant="filled"
                                        size="medium"
                                        required
                                        type="password"
                                        helperText={formErrors.confirm_password && formErrors.confirm_password || formErrors?.invalid
                                        }
                                        FormHelperTextProps={{ sx: { color: 'red' } }}
                                        value={confirm_password}
                                        onChange={(e) => setConfirm_password(e.target.value)}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <LockIcon />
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
                                    onClick={handleUpdate}
                                >
                                    {passwordLoading ? (
                                        <BeatLoader color="#bfd7ed" size={12} margin={4} />
                                    ) : (
                                        "Save"
                                    )}
                                </Button>
                                <Link
                                    onClick={() => { handleSettings("signIn") }}
                                    style={{ textDecoration: 'none', cursor: "pointer" }}
                                >
                                    Login Account
                                </Link>
                                <Copyright sx={{ mt: 5 }} />
                            </Box>
                        </Box>
                    }
                </Grid>
            </Grid>
            <Dialog
                fullScreen={fullScreen}
                open={open}
                onClose={handleClose}
                aria-labelledby="responsive-dialog-title"
            >
                <DialogContent dividers sx={{ backgroundColor: "#dee2e6" }}>
                    <DialogContentText sx={{ color: "#212529" }}>
                        It seems you are already logged in on another device. If you wish to log in on this device, Please use the
                        <span style={{ color: "red" }}> "Force Log Out" </span>
                        option below to log out from the other session.
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ backgroundColor: "#dee2e6" }}>
                    <Button sx={{ backgroundColor: "#16796f", borderRadius: 3 }} size="small" startIcon={<LogoutIcon />} variant="contained" onClick={handleForceLogOut}>
                        Force LogOut
                    </Button>
                </DialogActions>
            </Dialog>
        </ThemeProvider>
    );
}