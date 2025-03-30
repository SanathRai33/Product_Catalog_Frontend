import React, { useState} from 'react';
import { useUserContext } from './Usercontext';
import './Form.css';

const FormComponent = () => {
    const { Addusers } = useUserContext();

    const [name, setName] = useState('');
    const [id, setId] = useState('');
    const [price, setPrice] = useState('');
    const [quant, setQuant] = useState('');
    const [desc, setDesc] = useState('');
    const [ing, setIng] = useState('');
    const [pic, setPic] = useState(null);
    const [imgurl, setImgurl] = useState('');

    const [errors, setErrors] = useState({
        name: false,
        id: false,
        price: false,
        quant: false,
        desc: false,
        ing: false,
        pic: false,
    });

    const handleValidation = (field, value) => {
        setErrors((prev) => ({
            ...prev,
            [field]: value.trim() === '',
        }));
    };

    const handleName = (e) => {
        setName(e.target.value);
        handleValidation('name', e.target.value);
    };

    const handleId = (e) => {
        setId(e.target.value);
        handleValidation('id', e.target.value);
    };

    const handlePrice = (e) => {
        setPrice(e.target.value);
        handleValidation('price', e.target.value);
    };

    const handleQuant = (e) => {
        setQuant(e.target.value);
        handleValidation('quant', e.target.value);
    };

    const handleDesc = (e) => {
        setDesc(e.target.value);
        handleValidation('desc', e.target.value);
    };

    const handleIng = (e) => {
        setIng(e.target.value);
        handleValidation('ing', e.target.value);
    };

    const handlePic = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPic(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImgurl(reader.result);
            };
            reader.readAsDataURL(file);
            setErrors((prev) => ({ ...prev, pic: false }));
        } else {
            setErrors((prev) => ({ ...prev, pic: true }));
        }
    };

    const handleReset = () => {
        setName('');
        setId('');
        setPrice('');
        setQuant('');
        setDesc('');
        setIng('');
        setPic(null);
        setImgurl('');
        setErrors({
            name: false,
            id: false,
            price: false,
            quant: false,
            desc: false,
            ing: false,
            pic: false,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (name.trim() === '' || id.trim() === '' || price === '' || quant.trim() === '' || desc.trim() === '' || ing.trim() === '' || !pic) {
            alert('Please fill all fields and upload an image.');
            return;
        }

        const formdata = {
            name: name.trim(),
            photo: imgurl,
            price: parseFloat(price),
            quantity: parseInt(quant, 10),
            description: desc.trim(),
            ingredients: ing.trim(),
        };

        try {
            await Addusers(formdata);
            alert('Product added successfully!');
            handleReset();
        } catch (error) {
            console.error('Error:', error);
            alert('There was a problem submitting the form');
        }
    };

    return (
        <form className="formcontainer" onSubmit={handleSubmit} onReset={handleReset}>
            <div className="nameboxs">
                <label className="namebox1" htmlFor="namefld">Product Name:</label>
                <input className="namebox" id="namefld" type="text" value={name} onChange={handleName}aria-label="Product Name"/>
                {errors.name && <span className="error">Enter Product name.</span>}
            </div>

            <div className="nameboxs">
                <label className="namebox1" htmlFor="idfld">Product ID:</label>
                <input className="namebox" id="idfld" type="text" value={id} onChange={handleId} aria-label="Product ID"/>
                {errors.id && <span className="error">Enter Product ID.</span>}
            </div>

            <div className="nameboxs">
                <label className="namebox1" htmlFor="pricefld">Product Price:</label>
                <input className="namebox" id="pricefld" type="number" value={price} onChange={handlePrice} aria-label="Product Price"/>
                {errors.price && <span className="error">Enter Product price.</span>}
            </div>

            <div className="nameboxs">
                <label className="namebox1" htmlFor="quantfld">Product Quantity:</label>
                <input className="namebox" id="quantfld" type="text" value={quant}  onChange={handleQuant} aria-label="Product Quantity"/>
                {errors.quant && <span className="error">Enter Quantity.</span>}
            </div>

            <div className="addbox">
                <label className="namebox1" htmlFor="descfld">Description:</label>
                <textarea className="namebox" id="descfld" rows="6" value={desc} onChange={handleDesc} aria-label="Description"/>
                {errors.desc && <span className="error">Enter Description.</span>}
            </div>

            <div className="addbox">
                <label className="namebox1" htmlFor="ingfld">Ingredients:</label>
                <textarea className="namebox" id="ingfld" rows="6" value={ing} onChange={handleIng} aria-label="Ingredients"/>
                {errors.ing && <span className="error">Enter Ingredients.</span>}
            </div>

            <div className="imagebox">
                <label className="namebox1" htmlFor="imagefld">Product Photo:</label>
                <input type="file" className="namebox" id="imagefld" accept=".jpg,.jpeg,.png,.gif" onChange={handlePic} aria-label="Product Photo"/>
                {errors.pic && <span className="error">Upload your Product photo.</span>}
                {imgurl && <img src={imgurl} className="preview-img" alt='preview' />}
            </div>

            <div className="btnbox">
                <input type="submit" className="namebox submit-btn" value="SUBMIT" />
                <input type="reset" className="namebox reset-btn" value="CLEAR" />
            </div>
        </form>
    );
};

export default FormComponent;
