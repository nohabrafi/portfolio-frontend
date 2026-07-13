import React from "react";
import {NavLink} from "react-router";

const ButtonMailto = ({label}: { label: string }) => {
    return (
        <a
            href={`mailto:rafael.molnar@protonmail.com`}
            className={'text-white border-2 p-2 rounded-md cursor-pointer hover:bg-gray-500'}
        >
            {label}
        </a>
    );
};

export default ButtonMailto;
