import { render, screen } from '@testing-library/react'
import { Poster } from './Poster'

describe('Poster', () => {
  it('renders the image when a url is given', () => {
    render(<Poster id={1} title="Inception" url="/posters/inception.jpg" />)

    expect(screen.getByRole('img', { name: 'Inception' })).toHaveAttribute(
      'src',
      '/posters/inception.jpg',
    )
  })

  it('renders a placeholder with the first letter when there is no url', () => {
    render(<Poster id={1} title="Inception" />)

    const placeholder = screen.getByRole('img', { name: 'Inception' })
    expect(placeholder).toHaveTextContent('I')
    expect(placeholder).not.toHaveAttribute('src')
  })

  it('matches the snapshot of the placeholder', () => {
    const { asFragment } = render(<Poster id={1} title="Inception" />)

    expect(asFragment()).toMatchSnapshot()
  })
})
