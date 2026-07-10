# K-Means centroid step calculation
def calculate_centroid(points):
    return [sum(dim)/len(dim) for dim in zip(*points)]