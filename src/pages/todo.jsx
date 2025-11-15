import { useAtom } from 'jotai'
import { todosAtom, removeTodoAtom, addTodoAtom, chekbox, edit } from '../reducers'
import { Button, Modal, Checkbox, Input, Select, Space, Tag } from 'antd'
import { useState } from 'react'
export default function Todo() {
    const [name, setName] = useState('')
    const [todos] = useAtom(todosAtom)
    const [status, setStatus] = useState('all')
    const [search, setSearch] = useState('')
    const [, remove] = useAtom(removeTodoAtom)
    const [, add] = useAtom(addTodoAtom)
    const [, checkbox] = useAtom(chekbox)
    const [, editj] = useAtom(edit)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [nameEdit, setNameEdit] = useState('')
    const [idx, setIdx] = useState(null)
    const showModal = (e) => {
        setIsModalOpen(true);
        setNameEdit(e.name)
        setIdx(e.id)
    };
    const handleOk = () => {
        setIsModalOpen(false);
        editj({ id: idx, name: nameEdit })
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };
    return (
        <>
            <br />
            <Space className='d'>
                <Input className='S' style={{ width: "200px" }} placeholder='add' value={name} onInput={(e) => setName(e.target.value)} />
                <Button type='primary' onClick={() => add(name)}>Add</Button>
                <Select
                    onChange={setStatus}
                    options={[
                        { value: 'all', label: <strong>All</strong> },
                        { value: true, label: <strong>Active</strong> },
                        { value: false, label: <strong>Inactive</strong> },
                    ]}
                />
                <Input className='S' style={{ width: "200px" }} placeholder='search' value={search} onInput={(e) => setSearch(e.target.value)} />
            </Space>
            {todos
                .filter((e) => status == true ? e.status == true : status == false ? e.status == false : e)
                .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
                .map(e => (
                    <div className='cart' key={e.id}>
                        <h1>{e.name}</h1>
                        <Space>
                            <Tag style={{ width: "70px", padding: "5px", textAlign: "center" }} color={e.status ? 'green' : 'red'}>{e.status ? 'active' : 'inactive'}</Tag>
                            <Button danger onClick={() => remove(e.id)}>Delete</Button>
                            <Button type='default' onClick={() => showModal(e)}>Edit</Button>
                            <Checkbox checked={e.status} onChange={() => checkbox(e.id)} />
                        </Space>
                    </div>
                ))}
            <Modal
                width={280}
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Input style={{ width: "200px" }} placeholder='add' value={nameEdit} onInput={(e) => setNameEdit(e.target.value)} />
            </Modal>
        </>
    )
}
