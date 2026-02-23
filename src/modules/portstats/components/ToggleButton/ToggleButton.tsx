import React from 'react';
import styled from 'styled-components';

const InputWrapper = styled.label`
    position: relative;
`;

const Input = styled.input`
    position: absolute;
    left: -9999px;
    top: -9999px;

    &:checked + span {
        background-color: #849795;

        &:before {
            left: 25px;
        }
    }
`;

const Slider = styled.span`
    margin-top: 4px;
    display: flex;
    cursor: pointer;
    width: 50px;
    height: 25px;
    border-radius: 100px;
    background-color: #d3d3d3;
    position: relative;
    transition: background-color 0.2s;

    &:before {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 21px;
        height: 21px;
        border-radius: 45px;
        background: #fff;
        box-shadow: 0 2px 4px rgba(0, 35, 11, 0.2);
        transition: 0.2s;
    }
`;

const ToggleButton = ({ onChange, isToggled }: { onChange: (event: React.ChangeEvent<HTMLInputElement>) => void, isToggled: boolean }) => (
    <InputWrapper>
        <Input type="checkbox" onChange={onChange} checked={isToggled} />
        <Slider />
    </InputWrapper>
);

export default ToggleButton;