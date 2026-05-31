// CarCard Visar ett bilkort.
import { Link } from 'react-router-dom'
import type { Car } from '../types/car'

interface CarCardProps {
    car: Car
    index: number
}

function CarCard({ car, index }: CarCardProps) {
    return (
        <Link
            to={`/cars/${car.id}`}
            className={`car-card stagger-${index + 1}`}
        >
            {car.image ? (
                <img
                    className="car-card__image"
                    src={car.image}
                    alt={`${car.make} ${car.model}`}
                />
            ) : (
                <div className="car-card__placeholder">
                    {car.make.charAt(0)}
                </div>
            )}

            <div className="car-card__body">
                <h3 className="car-card__title">
                    {car.make} {car.model}
                </h3>
                <div className="car-card__meta">
                    <span>{car.year}</span>
                    <span
                        className={`car-card__badge car-card__badge--${car.drivetrain}`}
                    >
                        {car.drivetrain}
                    </span>
                </div>
                <div className="car-card__stats">
                    <div>
                        <div className="car-card__stat-value">{car.pi}</div>
                        <div className="car-card__stat-label">hp</div>
                    </div>
                    <div>
                        <div className="car-card__stat-value">
                            {car.topSpeed}
                        </div>
                        <div className="car-card__stat-label">km/h</div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default CarCard
