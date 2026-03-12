import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    dragStart(event) {
        // Add the dragging class for visual feedback
        event.target.classList.add("dragging")

        // Set the data transfer with the todo ID
        event.dataTransfer.setData("application/todo-id", event.currentTarget.dataset.todoId)
        // For firefox compatibility
        event.dataTransfer.effectAllowed = "move"
    }

    dragEnd(event) {
        event.target.classList.remove("dragging")
    }

    dragOver(event) {
        event.preventDefault()
        event.dataTransfer.dropEffect = "move"
        event.currentTarget.classList.add("drag-over")
    }

    dragLeave(event) {
        event.currentTarget.classList.remove("drag-over")
    }

    drop(event) {
        event.preventDefault()
        event.currentTarget.classList.remove("drag-over")

        const todoId = event.dataTransfer.getData("application/todo-id")
        if (!todoId) return

        // Get the CSRF token from the meta tag
        const csrfToken = document.querySelector('meta[name="csrf-token"]').content

        // Send a fetch request to update the todo
        fetch(`/todos/${todoId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-Token': csrfToken,
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                todo: { completed: true }
            })
        })
            .then(response => {
                if (response.ok) {
                    // Just reload the page to see the updated panels and trigger the audio if completed
                    window.location.reload()
                } else {
                    console.error("Failed to update todo status")
                }
            })
            .catch(error => {
                console.error("Error during drop update:", error)
            })
    }
}
