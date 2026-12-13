import { Button, CircularProgress, InputAdornment, TextField, Typography } from "@mui/material";
import { CheckCircleOutlined, ErrorOutlined } from "@mui/icons-material";
import { useState } from "react";
import { useIntl } from "react-intl";
import { useSearchParams } from "react-router-dom";
import { useRegister, useUsernameAvailability } from "../api";
import { FormCard, Link, PageTitle, PasswordField } from "../components";
import { getFieldError, getFormError } from "../util/errors";
import { useDebouncedValue } from "../util/useDebouncedValue";
import {
    DISPLAY_NAME_MAX_LENGTH,
    isValidEmail,
    isValidPassword,
    isValidUsername,
    PASSWORD_MAX_LENGTH,
    PASSWORD_MIN_LENGTH,
} from "../util/validation";

type RegisterField = "email" | "username" | "password" | "displayName";
type RegisterErrors = Partial<Record<RegisterField, string>>;

const FIELDS: RegisterField[] = ["email", "username", "password", "displayName"];

export const Register = () => {
    const intl = useIntl();
    const [searchParams] = useSearchParams();
    const register = useRegister();
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [displayName, setDisplayName] = useState("");
    const [errors, setErrors] = useState<RegisterErrors>({});

    // Live availability check, 300 ms after typing stops, once the format is valid.
    const debouncedUsername = useDebouncedValue(username.trim());
    const usernameFormatOk = isValidUsername(debouncedUsername);
    const availability = useUsernameAvailability(debouncedUsername, usernameFormatOk);
    const isCheckingUsername =
        username.trim() !== debouncedUsername || (usernameFormatOk && availability.isFetching);

    const loginPath = `/login${searchParams.get("next") ? `?next=${encodeURIComponent(searchParams.get("next") ?? "")}` : ""}`;

    const availabilityMessage = (): { text: string; ok: boolean } | undefined => {
        if (!username || isCheckingUsername || !usernameFormatOk || !availability.data) {
            return undefined;
        }
        return availability.data.available
            ? { text: intl.formatMessage({ id: "username_available" }), ok: true }
            : {
                  text: intl.formatMessage({
                      id: `username_${availability.data.reason ?? "taken"}`,
                  }),
                  ok: false,
              };
    };

    const validate = (): RegisterErrors => {
        const result: RegisterErrors = {};
        if (!isValidEmail(email.trim())) {
            result.email = intl.formatMessage({ id: "validation_email" });
        }
        if (!isValidUsername(username.trim())) {
            result.username = intl.formatMessage({ id: "validation_username" });
        }
        if (!isValidPassword(password)) {
            result.password = intl.formatMessage(
                { id: "validation_password" },
                { min: PASSWORD_MIN_LENGTH, max: PASSWORD_MAX_LENGTH },
            );
        }
        if (displayName.trim().length > DISPLAY_NAME_MAX_LENGTH) {
            result.displayName = intl.formatMessage(
                { id: "validation_max_length" },
                { max: DISPLAY_NAME_MAX_LENGTH },
            );
        }
        return result;
    };

    // RequireGuest redirects to ?next= as soon as the new session is set.
    const handleSubmit = () => {
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length === 0) {
            register.mutate({
                email: email.trim(),
                username: username.trim(),
                password,
                displayName: displayName.trim() || undefined,
            });
        }
    };

    const fieldError = (field: RegisterField) =>
        errors[field] ?? getFieldError(intl, register.error, field);

    const availabilityResult = availabilityMessage();
    const usernameError = fieldError("username") ??
        (availabilityResult && !availabilityResult.ok ? availabilityResult.text : undefined);
    const usernameHelper =
        usernameError ??
        availabilityResult?.text ??
        intl.formatMessage({ id: "username_hint" });

    return (
        <>
            <PageTitle title={intl.formatMessage({ id: "register_title" })} />
            <FormCard
                narrow
                title={intl.formatMessage({ id: "register_title" })}
                error={getFormError(intl, register.error, FIELDS)}
                onSubmit={handleSubmit}
                footer={
                    <Typography variant="body2">
                        {intl.formatMessage({ id: "register_have_account" })}{" "}
                        <Link to={loginPath}>{intl.formatMessage({ id: "login_title" })}</Link>
                    </Typography>
                }
            >
                <TextField
                    label={intl.formatMessage({ id: "field_email" })}
                    type="email"
                    autoComplete="email"
                    autoFocus
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    error={Boolean(fieldError("email"))}
                    helperText={fieldError("email")}
                />
                <TextField
                    label={intl.formatMessage({ id: "field_username" })}
                    autoComplete="username"
                    required
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    error={Boolean(usernameError)}
                    helperText={usernameHelper}
                    slotProps={{
                        input: {
                            endAdornment: (
                                <InputAdornment position="end">
                                    {isCheckingUsername && username && usernameFormatOk ? (
                                        <CircularProgress size={20} />
                                    ) : availabilityResult?.ok ? (
                                        <CheckCircleOutlined color="success" />
                                    ) : availabilityResult ? (
                                        <ErrorOutlined color="error" />
                                    ) : null}
                                </InputAdornment>
                            ),
                        },
                    }}
                />
                <PasswordField
                    label={intl.formatMessage({ id: "field_password" })}
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    error={Boolean(fieldError("password"))}
                    helperText={
                        fieldError("password") ??
                        intl.formatMessage(
                            { id: "password_hint" },
                            { min: PASSWORD_MIN_LENGTH },
                        )
                    }
                />
                <TextField
                    label={intl.formatMessage({ id: "field_display_name_optional" })}
                    autoComplete="nickname"
                    value={displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                    error={Boolean(fieldError("displayName"))}
                    helperText={
                        fieldError("displayName") ??
                        intl.formatMessage({ id: "display_name_hint" })
                    }
                />
                <Button type="submit" variant="contained" size="large" loading={register.isPending}>
                    {intl.formatMessage({ id: "register_submit" })}
                </Button>
            </FormCard>
        </>
    );
};
