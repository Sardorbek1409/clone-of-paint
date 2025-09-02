const canvas = document.querySelector('canvas'),
	toolBtns = document.querySelectorAll('.tool'),
	fillColor = document.querySelector('#fill_color'),
	sizeSlider = document.querySelector('#size_slider'),
	colorBtns = document.querySelectorAll('.colors .option'),
	colorPicker = document.querySelector('#color_picker'),
	clearCanvasBtn = document.querySelector('.clear_canvas'),
	saveCanvasBtn = document.querySelector('.save_canvas')

let context = canvas.getContext('2d'),
	isDrawing = false,
	brushWidth = 5,
	selectedTool = 'brush',
	selectedColor = '#000',
	prevMouseX,
	prevMouseY,
	snapshot

// border of canvas
window.addEventListener('load', () => {
	canvas.width = canvas.offsetWidth
	canvas.height = canvas.offsetHeight
	setCanvasBackground()
})

// start draw when enter the mouse
const startDraw = e => {
	isDrawing = true
	// start point
	prevMouseX = e.offsetX
	prevMouseY = e.offsetY
	// it helps to start new start point. If don't add this end point and start point complete
	context.beginPath()
	// size of brush
	context.lineWidth = brushWidth
	// stroke is line and fill is inside of stroke shape
	context.strokeStyle = selectedColor
	context.fillStyle = selectedColor
	// take data in canvas for create shapes
	snapshot = context.getImageData(0, 0, canvas.width, canvas.height)
}

// choose brush and other shapes
const drawing = e => {
	if (!isDrawing) return

	// Path of shapes
	context.putImageData(snapshot, 0, 0)

	switch (selectedTool) {
		case 'brush':
			context.lineTo(e.offsetX, e.offsetY)
			context.stroke()
			break
		case 'rectangle':
			drawRectangle(e)
			break
		case 'circle':
			drawCircle(e)
			break
		case 'treeangle':
			drawTreeangle(e)
			break
		case 'eraser':
			const isEraser = selectedTool == 'eraser' ? '#fff' : selectedTool
			context.strokeStyle = isEraser
			context.lineTo(e.offsetX, e.offsetY)
			context.stroke()
		default:
			break
	}
}

// stop draw when remove the mouse
const stopDraw = () => {
	isDrawing = false
}

canvas.addEventListener('mousemove', drawing)
canvas.addEventListener('mousedown', startDraw)
canvas.addEventListener('mouseup', stopDraw)

// Draw rectangle
const drawRectangle = e => {
	fillColor.checked
		? context.fillRect(
				e.offsetX,
				e.offsetY,
				prevMouseX - e.offsetX,
				prevMouseY - e.offsetY
		  )
		: context.strokeRect(
				e.offsetX,
				e.offsetY,
				prevMouseX - e.offsetX,
				prevMouseY - e.offsetY
		  )
}

// Draw circle
const drawCircle = e => {
	context.beginPath()

	// Take difference of width va height
	const width = e.offsetX - prevMouseX
	const height = e.offsetY - prevMouseY

	// Center coordinates (the center of the rectangle where the line is drawn)
	const centerX = prevMouseX + width / 2
	const centerY = prevMouseY + height / 2

	// Calculate radiusX and radiusY (they don't have to be equal to be a circle)
	const radiusX = Math.abs(width / 2)
	const radiusY = Math.abs(height / 2)

	// Draw an Ellipse
	context.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI)

	// Fill or draw
	fillColor.checked ? context.fill() : context.stroke()
}

// Draw treeangle
const drawTreeangle = e => {
	context.beginPath()
	context.lineTo(prevMouseX, prevMouseY)
	context.lineTo(e.offsetX, e.offsetY)
	context.lineTo(prevMouseX * 2 - e.offsetX, e.offsetY)
	context.closePath()
	context.stroke()
	fillColor.checked ? context.fill() : context.stroke()
}

// Change width of Brush
sizeSlider.addEventListener('change', () => (brushWidth = sizeSlider.value))

// Change colors of shapes or brush
colorBtns.forEach(btn => {
	btn.addEventListener('click', e => {
		document.querySelector('.options .selected').classList.remove('selected')
		btn.classList.add('selected')
		const bgColor = window
			.getComputedStyle(btn)
			.getPropertyValue('background-color')
		selectedColor = bgColor
	})
})

// Change colors of Color Picker
colorPicker.addEventListener('change', () => {
	colorPicker.parentElement.style.background = colorPicker.value
	colorPicker.parentElement.click()
})

// Tool Buttons and give them active class
toolBtns.forEach(btn => {
	btn.addEventListener('click', () => {
		document.querySelector('.options .active').classList.remove('active')
		btn.classList.add('active')
		selectedTool = btn.id
	})
})

// Give background when you save image
const setCanvasBackground = () => {
	context.fillStyle = '#fff'
	context.fillRect(0, 0, canvas.width, canvas.height)
	context.fillStyle = selectedColor
}

// Clear button
clearCanvasBtn.addEventListener('click', () => {
	context.clearRect(0, 0, canvas.width, canvas.height)
	setCanvasBackground()
})

// Save button
saveCanvasBtn.addEventListener('click', () => {
	const link = document.createElement('a')
	link.download = `page${Date.now()}.jpg`
	link.href = canvas.toDataURL()
	link.click()
})
