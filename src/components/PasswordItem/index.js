import './index.css'

const PasswordItem = props => {
  const {passwordDetails, deleteItem, isChecked} = props
  const {website, username, password, id} = passwordDetails

  const passwordItem = isChecked ? (
    <p>{password}</p>
  ) : (
    <div>
      <img
        src='https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png'
        alt='stars'
        className='star-image'
      />
    </div>
  )

  const initial = website[0].toUpperCase()

  const onDelete = () => {
    deleteItem(id)
  }

  return (
    <li className='list-content'>
      <div className='list-type'>
        <div className='initial-section'>{initial}</div>
        <div className='website-name-password-details'>
          <p className='content'>{website}</p>
          <p className='content'>{username}</p>
          {passwordItem}
        </div>
        <div>
          <button
            data-testid='delete'
            type='button'
            className='delete-button'
            onClick={onDelete}
          >
            <img
              src='https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png'
              alt='delete'
              className='delete'
            />
          </button>
        </div>
      </div>
    </li>
  )
}

export default PasswordItem
