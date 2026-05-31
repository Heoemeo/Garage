// Startsida — visar alla bilar i en grid
import { useEffect, useState } from 'react'
import { getCars } from '../api/carApi'
import type { Car, Drivetrain } from '../types/car'
import CarCard from '../components/CarCard'
import StatusMessage from '../components/StatusMessage'

type Filter = 'ALL' | Drivetrain

function Home() {
    const [cars, setCars] = useState<Car[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [filter, setFilter] = useState<Filter>('ALL')

    useEffect(() => {
        getCars()
            .then(setCars)
            .catch(() =>
                setError(
                    'Kunde inte hämta bilar. Kör servern (npm run server)?'
                )
            )
            .finally(() => setLoading(false))
    }, [])

    const handleFilter = (value: Filter) => setFilter(value)

    const visibleCars =
        filter === 'ALL' ? cars : cars.filter((c) => c.drivetrain === filter)

    if (loading)
        return <StatusMessage type="loading" message="Laddar garage…" />
    if (error) return <StatusMessage type="error" message={error} />

    return (
        <div className="page">
            <header className="page__header">
                <div>
                    <h1 className="page__title">Garaget</h1>
                    <p className="page__subtitle">
                        {cars.length} bilar i samlingen
                    </p>
                </div>
                <div className="navbar__links">
                    {(['ALL', 'RWD', 'AWD', 'FWD'] as Filter[]).map((f) => (
                        <button
                            key={f}
                            className={`btn ${filter === f ? 'btn--primary' : 'btn--ghost'}`}
                            onClick={() => handleFilter(f)}
                        >
                            {f === 'ALL' ? 'Alla' : f}
                        </button>
                    ))}
                </div>
            </header>

            {visibleCars.length === 0 ? (
                <StatusMessage
                    type="empty"
                    message="Inga bilar matchar filtret."
                />
            ) : (
                <div className="grid">
                    {/* Listrendering */}
                    {visibleCars.map((car, i) => (
                        <CarCard key={car.id} car={car} index={i} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Home
