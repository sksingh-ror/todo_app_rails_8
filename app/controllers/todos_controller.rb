class TodosController < ApplicationController
  before_action :set_todo, only: %i[ show edit update destroy ]

  # GET /todos or /todos.json
  def index
    @incomplete_todos = Todo.where(completed: [ false, nil ]).order(created_at: :desc)
    @completed_todos = Todo.where(completed: true).order(updated_at: :desc)
  end

  # GET /todos/1 or /todos/1.json
  def show
  end

  # GET /todos/new
  def new
    @todo = Todo.new
  end

  # GET /todos/1/edit
  def edit
  end

  # POST /todos or /todos.json
  def create
    @todo = Todo.new(todo_params)

    respond_to do |format|
      if @todo.save
        format.html { redirect_to todos_path, notice: "Todo was successfully created." }
        format.json { render :show, status: :created, location: @todo }
      else
        format.html { render :new, status: :unprocessable_entity }
        format.json { render json: @todo.errors, status: :unprocessable_entity }
      end
    end
  end

  # PATCH/PUT /todos/1 or /todos/1.json
  def update
    was_completed = @todo.completed
    respond_to do |format|
      if @todo.update(todo_params)
        is_completed = @todo.completed
        if !was_completed && is_completed
          flash[:play_sound] = true
        end
        format.html { redirect_to todos_path, notice: "Todo was successfully updated.", status: :see_other }
        format.json do
          # Keep the flash so it survives the manual Javascript window.location.reload()
          flash.keep(:play_sound) if flash[:play_sound]
          render :show, status: :ok, location: @todo
        end
      else
        format.html { render :edit, status: :unprocessable_entity }
        format.json { render json: @todo.errors, status: :unprocessable_entity }
      end
    end
  end

  # DELETE /todos/1 or /todos/1.json
  def destroy
    @todo.destroy!

    respond_to do |format|
      format.html { redirect_to todos_path, notice: "Todo was successfully destroyed.", status: :see_other }
      format.json { head :no_content }
    end
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_todo
      @todo = Todo.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def todo_params
      params.expect(todo: [ :title, :description, :completed ])
    end
end
