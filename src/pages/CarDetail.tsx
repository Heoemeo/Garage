// Hämta bil type shi

import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getCarById, updateCar, deleteCar } from '../api/carApi'
import type { Car } from '../types/car'
import StatusMessage from '../components/StatusMessage'

function CarDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [car, setCar] = useState<Car | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        getCarById(Number(id))
            .then(setCar)
            .catch(() => setError('Bilen hittades inte.'))
            .finally(() => setLoading(false))
    }, [id])

    // höjer hp med 10
    const handleTune = async () => {
        if (!car) return
        const updated = await updateCar(car.id, { pi: car.pi + 10 })
        setCar(updated)
    }

    // DELETE
    const handleDelete = async () => {
        if (!car) return
        await deleteCar(car.id)
        navigate('/')
    }

    if (loading) return <StatusMessage type="loading" message="Laddar bil…" />
    if (error || !car) return <StatusMessage type="error" message={error} />

    return (
        <div className="page">
            <button className="btn btn--ghost" onClick={() => navigate('/')}>
                ← Tillbaka
            </button>

            <div className="detail" style={{ marginTop: '1.5rem' }}>
                {car.image ? (
                    <img
                        className="detail__hero"
                        src={car.image}
                        alt={car.model}
                    />
                ) : (
                    <div
                        className="car-card__placeholder"
                        style={{ height: 320 }}
                    >
                        {car.make.charAt(0)}
                    </div>
                )}

                <div className="detail__body">
                    <h1 className="page__title">
                        {car.make} {car.model}
                    </h1>
                    <p className="page__subtitle">
                        {car.year} · {car.drivetrain}
                    </p>

                    <div className="detail__stats-grid">
                        <div className="detail__stat">
                            <div className="car-card__stat-value">{car.pi}</div>
                            <div className="car-card__stat-label">
                                Hästkrafter
                            </div>
                        </div>
                        <div className="detail__stat">
                            <div className="car-card__stat-value">
                                {car.topSpeed}
                            </div>
                            <div className="car-card__stat-label">
                                Toppfart (km/h)
                            </div>
                        </div>
                        <div className="detail__stat">
                            <div className="car-card__stat-value">
                                {car.year}
                            </div>
                            <div className="car-card__stat-label">
                                Årsmodell
                            </div>
                        </div>
                    </div>

                    <div className="navbar__links">
                        <button
                            className="btn btn--primary"
                            onClick={handleTune}
                        >
                            ⚡ Trimma (+10 hk)
                        </button>
                        <button
                            className="btn btn--danger"
                            onClick={handleDelete}
                        >
                            🗑 Ta bort
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CarDetail
