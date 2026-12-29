def calculate_difficulty(score, mistakes, time_taken):

    if mistakes == 0 and time_taken < 20:
        return "EXTREME"

    elif mistakes >= 3:
        return "MEDIUM"

    return "HARD"