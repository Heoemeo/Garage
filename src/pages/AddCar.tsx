//allt för att ladda upp bil samt bild
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createCar, uploadImage } from '../api/carApi'
import type { CarInput, Drivetrain } from '../types/car'

function AddCar() {
    const navigate = useNavigate()
    const [form, setForm] = useState<CarInput>({
        make: '',
        model: '',
        year: 2024,
        pi: 700,
        topSpeed: 250,
        drivetrain: 'RWD',
        image: ''
    })
    const [preview, setPreview] = useState('')
    const [uploading, setUploading] = useState(false)
    const [saving, setSaving] = useState(false)


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target
        const numeric = ['year', 'pi', 'topSpeed']
        setForm((prev) => ({
            ...prev,
            [name]: numeric.includes(name) ? Number(value) : value
        }))
    }

    // Bilduppladdning
    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setUploading(true)
        setPreview(URL.createObjectURL(file)) // lokal förhandsvisning direkt
        try {
            const url = await uploadImage(file)
            setForm((prev) => ({ ...prev, image: url }))
        } finally {
            setUploading(false)
        }
    }

    // POST — spara bilen
    const handleSubmit = async () => {
        if (!form.make || !form.model) return
        setSaving(true)
        try {
            const created = await createCar(form)
            navigate(`/cars/${created.id}`)
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="page">
            <h1 className="page__title">Lägg till bil</h1>
            <p className="page__subtitle" style={{ marginBottom: '2rem' }}>
                Fyll i specifikationer och ladda upp en bild.
            </p>

            <div className="form">
                <div className="form__group">
                    <label className="form__label">Märke</label>
                    <input
                        className="form__input"
                        name="make"
                        value={form.make}
                        onChange={handleChange}
                        placeholder="t.ex. Porsche"
                    />
                </div>

                <div className="form__group">
                    <label className="form__label">Modell</label>
                    <input
                        className="form__input"
                        name="model"
                        value={form.model}
                        onChange={handleChange}
                        placeholder="t.ex. 911 GT3"
                    />
                </div>

                <div className="form__group">
                    <label className="form__label">Årsmodell</label>
                    <input
                        className="form__input"
                        type="number"
                        name="year"
                        value={form.year}
                        onChange={handleChange}
                    />
                </div>

                <div className="form__group">
                    <label className="form__label">Hästkrafter</label>
                    <input
                        className="form__input"
                        type="number"
                        name="pi"
                        value={form.pi}
                        onChange={handleChange}
                    />
                </div>

                <div className="form__group">
                    <label className="form__label">Toppfart (km/h)</label>
                    <input
                        className="form__input"
                        type="number"
                        name="topSpeed"
                        value={form.topSpeed}
                        onChange={handleChange}
                    />
                </div>

                <div className="form__group">
                    <label className="form__label">Drivlina</label>
                    <select
                        className="form__select"
                        name="drivetrain"
                        value={form.drivetrain}
                        onChange={handleChange}
                    >
                        {(['RWD', 'AWD', 'FWD'] as Drivetrain[]).map((d) => (
                            <option key={d} value={d}>
                                {d}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form__group">
                    <label className="form__label">Bild</label>
                    <input type="file" accept="image/*" onChange={handleFile} />
                </div>

                {preview && (
                    <div className="form__preview">
                        <img src={preview} alt="Förhandsvisning" />
                    </div>
                )}

                <button
                    className="btn btn--primary"
                    onClick={handleSubmit}
                    disabled={saving || uploading}
                >
                    {uploading
                        ? 'Laddar upp bild…'
                        : saving
                          ? 'Sparar…'
                          : 'Spara bil'}
                </button>
            </div>
        </div>
    )
}

export default AddCar
