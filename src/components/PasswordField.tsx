import { IconButton, InputAdornment, TextField, type TextFieldProps } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";
import { useIntl } from "react-intl";

export type PasswordFieldType = Omit<TextFieldProps, "type">;

/** A password TextField with a show/hide toggle. */
export const PasswordField = (props: PasswordFieldType) => {
    const intl = useIntl();
    const [visible, setVisible] = useState(false);

    return (
        <TextField
            {...props}
            type={visible ? "text" : "password"}
            slotProps={{
                input: {
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label={intl.formatMessage({
                                    id: visible ? "password_hide" : "password_show",
                                })}
                                onClick={() => setVisible((value) => !value)}
                                edge="end"
                            >
                                {visible ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
};
